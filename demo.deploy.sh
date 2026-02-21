#!/bin/bash

## Not able to write on the dir?
## TRY
### sudo chown -R $USER:$USER /var/www/html/app-truegage
### sudo chmod -R 755 /var/www/html/app-truegage

# Configuration
# FILL IN THESE DETAILS
SERVER=""
USER="ubuntu"                            # Change to your linux user (e.g., ubuntu, root, ec2-user)
REMOTE_PATH="/var/www/html/the-frontend" # Target directory on the Linux server
# REMOTE_PATH="/var/www/html/app-truegage"  # Target directory on the Linux server

# Authentication Configuration
# Options: "auto", "password", "pem"
# - "auto"     : Uses default SSH configuration (SSH keys in ~/.ssh/ or ssh-agent). Recommended.
# - "password" : Uses 'sshpass' with the provided password.
# - "pem"      : Uses a specific private key file (e.g., AWS .pem file).
AUTH_TYPE="pem"

# Credentials (fill based on AUTH_TYPE)
PASSWORD=""                               # Required if AUTH_TYPE="password"
KEY_PATH="/home/dracu/auth/something.pem" # Required if AUTH_TYPE="pem" (Absolute or relative path)

# Build Configuration
BUILD_DIR="./dist"
LOG_FILE="deployment.log"
TIMESTAMP=$(date +%Y%m%d%H%M%S)
ARCHIVE_FILE="build_${TIMESTAMP}.tar.gz"

# ------------------------------------------------------------------------------
# Authentication Logic
# ------------------------------------------------------------------------------
CMD_PREFIX=""
SSH_OPTS="-o StrictHostKeyChecking=no"

if [[ "$AUTH_TYPE" == "password" ]]; then
  if [[ -z "$PASSWORD" ]]; then
    echo -e "\n\e[1;41m ❌ ERROR: AUTH_TYPE is 'password' but PASSWORD is empty. \e[0m"
    exit 1
  fi
  if ! command -v sshpass &>/dev/null; then
    echo -e "\n\e[1;41m ❌ ERROR: 'sshpass' is not installed. Required for password auth. \e[0m"
    echo -e "Install it via: sudo apt install sshpass (Debian/Ubuntu) or brew install sshpass (Mac)"
    exit 1
  fi
  CMD_PREFIX="sshpass -p $PASSWORD"

elif [[ "$AUTH_TYPE" == "pem" ]]; then
  if [[ -z "$KEY_PATH" ]]; then
    echo -e "\n\e[1;41m ❌ ERROR: AUTH_TYPE is 'pem' but KEY_PATH is empty. \e[0m"
    exit 1
  fi
  if [[ ! -f "$KEY_PATH" ]]; then
    echo -e "\n\e[1;41m ❌ ERROR: Key file not found at: $KEY_PATH \e[0m"
    exit 1
  fi
  # chmod key just in case, ssh requires strict permissions
  # chmod 600 "$KEY_PATH" # Optional: might require user intervention if owned by root
  SSH_OPTS="$SSH_OPTS -i $KEY_PATH"
fi

# ------------------------------------------------------------------------------
# Deployment Script
# ------------------------------------------------------------------------------

# Function to log messages
log() {
  echo -e "\n\e[1;34m[$(date '+%Y-%m-%d %H:%M:%S')]\e[0m $1" | tee -a "$LOG_FILE"
}

# Function to display error messages
error() {
  echo -e "\n\e[1;41m ❌ ERROR: $1 ❌ \e[0m" | tee -a "$LOG_FILE"
  exit 1
}

# Get the current branch
BRANCH=$(git rev-parse --abbrev-ref HEAD)
log "Current branch: \e[1;33m$BRANCH\e[0m"

# Restrict deployment to specific branches
if [[ "$BRANCH" != "main" && "$BRANCH" != "master" && "$BRANCH" != "production" && "$BRANCH" != "dev" ]]; then
  error "🚫 No access! Deployment is only allowed for 'main', 'master', 'production', and 'dev'."
fi

# Deployment branch confirmation
if [[ "$BRANCH" == "dev" ]]; then
  log "\e[1;32m✅ Deploying automatically to development...\e[0m"
else
  echo -e "\n\e[1;41m ⚠️ WARNING: You are deploying to PRODUCTION ($BRANCH) ⚠️ \e[0m"
  echo -e "\e[1;97mAre you sure you want to continue? (Y/N)\e[0m"
  read -r CONFIRMATION
  if [[ "$CONFIRMATION" != "Y" && "$CONFIRMATION" != "y" ]]; then
    log "\e[1;31mDeployment aborted.\e[0m"
    exit 0
  fi
fi

# Run build
log "🚀 Running build for latest changes..."
npm run build || error "Build failed. Please check the logs above."

# Compress build directory (Using tar for Linux compatibility)
log "📦 Compressing build files..."
(cd "$BUILD_DIR" && tar -czf "../$ARCHIVE_FILE" .) || error "Failed to compress build files."

# Prepare remote directory
log "📂 Preparing remote directory on server..."
# 1. Create directory if not exists (-p)
# 2. Clean directory content (rm -rf *)
$CMD_PREFIX ssh $SSH_OPTS "$USER@$SERVER" \
  "mkdir -p $REMOTE_PATH && rm -rf $REMOTE_PATH/*" || error "Failed to prepare remote directory. Check permissions and auth."

# Upload archive
log "📤 Uploading files to server..."
$CMD_PREFIX scp $SSH_OPTS "$ARCHIVE_FILE" "$USER@$SERVER:/tmp/" || error "Failed to upload archive."

# Extract on server
log "📂 Extracting files on the server..."
$CMD_PREFIX ssh $SSH_OPTS "$USER@$SERVER" \
  "tar -xzf /tmp/$ARCHIVE_FILE -C $REMOTE_PATH && rm /tmp/$ARCHIVE_FILE" || error "Failed to extract files on the server."

# Clean up local archive
rm "$ARCHIVE_FILE"

log "\e[1;32m✅ Deployment successful!\e[0m"

# List deployed files (optional verification)
$CMD_PREFIX ssh $SSH_OPTS "$USER@$SERVER" \
  "ls -R $REMOTE_PATH | head -n 20" >>"$LOG_FILE"

log "\e[1;32m🎉 Deployment completed.\e[0m"
