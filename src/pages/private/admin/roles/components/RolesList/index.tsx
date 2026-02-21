import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ListRolesAPI } from "@/services/api";
import { useQuery } from "@tanstack/react-query";
import useAuthStore from "@/store/useAuthStore";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Filter, LoaderIcon, Shield } from "lucide-react";
import SearchBar from "@/components/SearchBar";
import { useSearchParams, useNavigate } from "react-router";
import PaginationButtons from "@/components/PaginationButtons";
import routePath from "@/router/routePath";
import { UpdateRoleForm } from "../UpdateRoleForm";

const RolesList = () => {
  const navigate = useNavigate();
  const { data: authData } = useAuthStore();
  const [searchParams] = useSearchParams();
  const search = searchParams.get("filter") || "";
  const page = parseInt(searchParams.get("page") || "1") || 1;

  const { data, isLoading } = useQuery({
    queryKey: [ListRolesAPI.name, search, page],
    queryFn: () => ListRolesAPI({ search, page: page - 1, size: 10 }),
  });

  const roles = data?.data?.content || [];
  const totalPages = data?.data?.totalPages || 0;

  return (
    <Card>
      <CardHeader className="">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-medium"></CardTitle>
          <div className="flex gap-2">
            <SearchBar placeholder="Search roles..." className="w-64" />
            <Button variant="outline" size="icon">
              <Filter className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Role Code</TableHead>
              <TableHead>Role Name</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={4} className="text-center h-24">
                  <div className="flex justify-center items-center">
                    <LoaderIcon className="animate-spin h-6 w-6 mr-2" />{" "}
                    Loading...
                  </div>
                </TableCell>
              </TableRow>
            ) : roles.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={4}
                  className="text-center h-24 text-muted-foreground"
                >
                  No roles found.
                </TableCell>
              </TableRow>
            ) : (
              roles.map((role: any) => (
                <TableRow key={role.id}>
                  <TableCell className="font-mono font-medium flex items-center gap-2">
                    <Shield className="h-4 w-4 text-muted-foreground" />
                    {role.code}
                  </TableCell>
                  <TableCell>{role.name}</TableCell>
                  <TableCell>
                    <Badge variant={role.active ? "default" : "secondary"}>
                      {role.active ? "Active" : "Inactive"}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right flex items-center justify-end gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => navigate(`${routePath.roles}/${role.id}`)}
                    >
                      Manage Permissions
                    </Button>
                    <UpdateRoleForm role={role} />
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
        <PaginationButtons pageCount={totalPages} />
      </CardContent>
    </Card>
  );
};

export default RolesList;
