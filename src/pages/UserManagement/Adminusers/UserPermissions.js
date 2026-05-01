import React, { useState, useMemo, useEffect } from 'react';
import TableData from '../../../components/Atoms/TableData/TableData';
import SearchComponent from '../../../components/Atoms/New Table/NewTable';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { getAllModulePermission, getAllModulePermissionForUser, updateModulePermission } from '../../../Redux/userManagementSlice';
import { toast } from 'sonner';
import Loader from '../../../components/Loader/Loader';
import PermissionsSelector from '../../../components/Atoms/PermissionsTab/PermissionsSelector';



const UserPermissions = ({setModuleName}) => {
    const { id } = useParams();
    const dispatch = useDispatch();
    const selector = useSelector(state => state.user);
    const [permissions, setPermissions] = useState([]);
    const [filters, setFilters] = useState({ search: '' });
    const [userName, setUserName] = useState([])

    useEffect(() => {
        if (id) {
            dispatch(getAllModulePermissionForUser({ _id: id, isUpdate: true }));
        }
    }, [id, dispatch]);

    useEffect(() => {
        if (selector?.getAllModulePermissionForUserData?.data?.data) {
            const apiData = selector.getAllModulePermissionForUserData.data.data;
            const firstUserName = apiData?.[0]?.role_id?.userName || '';
            setUserName(firstUserName);
            setModuleName(firstUserName)

            const formattedPermissions = apiData.map(item => ({
                id: item._id,
                module: item.module_code.name,
                tab: item.module_code.tab,
                permissions: [
                    item.view && "view",
                    item.add && "add",
                    item.edit && "edit",
                    item.delete && "delete",
                    item.status && "status",
                    item.approval && "approval",
                    item.none && "none"
                ].filter(Boolean)
            }));
            setPermissions(formattedPermissions);
        }
    }, [selector?.getAllModulePermissionForUserData]);

    const handlePermissionChange = (permissionId, newPermissions) => {
        let finalPermissions = [...newPermissions];

        if (finalPermissions.includes("none")) {
            finalPermissions = ["none"];
        } else {
            if ((finalPermissions.includes("add") || finalPermissions.includes("edit")) && !finalPermissions.includes("view")) {
                finalPermissions.push("view");
            }
            if (!finalPermissions.includes("view")) {
                finalPermissions = finalPermissions.filter(perm => perm !== "add" && perm !== "edit");
            }
        }

        setPermissions(prev =>
            prev.map(item =>
                item.id === permissionId ? { ...item, permissions: finalPermissions } : item
            )
        );

        const apiPayload = {
            "_id": permissionId,
            "view": finalPermissions.includes("view") && !finalPermissions.includes("none"),
            "add": finalPermissions.includes("add") && !finalPermissions.includes("none"),
            "edit": finalPermissions.includes("edit") && !finalPermissions.includes("none"),
            "delete": finalPermissions.includes("delete") && !finalPermissions.includes("none"),
            "status": finalPermissions.includes("status") && !finalPermissions.includes("none"),
            "approval": finalPermissions.includes("approval") && !finalPermissions.includes("none"),
        };

        dispatch(updateModulePermission(apiPayload))
            .then((response) => {
                toast.success(response?.message || 'Permission Update Successfully!')
            })
            .catch((error) => {
                toast.error(error || 'Failed to update !')
                setPermissions(prev =>
                    prev.map(item => {
                        if (item.id === permissionId) {
                            const originalItem = selector?.getAllModulePermissionForUserData?.data?.data?.find(apiItem => apiItem._id === permissionId);
                            if (originalItem) {
                                const originalPermissions = [
                                    originalItem.view && "view",
                                    originalItem.add && "add",
                                    originalItem.edit && "edit",
                                    originalItem.delete && "delete",
                                    originalItem.status && "status",
                                    originalItem.approval && "approval",
                                    originalItem.none && "none"
                                ].filter(Boolean);
                                return { ...item, permissions: originalPermissions };
                            }
                        }
                        return item;
                    })
                );
            });
    };

    const filteredPermissions = useMemo(() => {
        return permissions.filter(permission =>
            permission.module.toLowerCase().includes(filters.search.toLowerCase()) ||
            permission.tab.toLowerCase().includes(filters.search.toLowerCase())
        );
    }, [permissions, filters.search]);

    const tableData = useMemo(() => {
        return filteredPermissions.map((permission) => [
            <div key={`module-${permission.id}`}>
                <div className="font-medium capitalize">{permission.module}</div>
            </div>,
            <PermissionsSelector
                key={`perm-${permission.id}`}
                module={permission.module}
                selected={permission.permissions}
                onChange={(value) => handlePermissionChange(permission.id, value)}
            />,
        ]);
    }, [filteredPermissions]);


    return (
        <div className="p-6 max-w-7xl mx-auto space-y-6">
            <Loader loading={selector?.loading} />
            <div className="flex items-center justify-between">
                <div>
                    <nav className="flex space-x-1 text-sm text-gray-500">
                        <span>Home</span>  <span>/</span>  <span>Admin User</span> <span>/</span>
                        <span className="text-gray-700 font-medium">Permissions</span>  <span>/</span>
                        <span className="text-gray-700 font-medium">{userName}</span>
                    </nav>
                </div>
            </div>

            <div className="bg-white overflow-hidden ">
                <div className="p-4 border-b">
                    <SearchComponent
                        filters={filters}
                        setFilters={setFilters}
                        placeholder="Search modules or tabs..."
                    />
                </div>
                <div className="overflow-x-auto">
                    <TableData
                        tableHeadings={['Module', 'Permissions']}
                        data={tableData}
                        className="min-w-full"
                    />
                </div>
            </div>
        </div>
    );
};

export default UserPermissions;
