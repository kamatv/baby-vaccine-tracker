// shareable custom table component, built using carbon DataTable elements with and empty state
import {
    Table,
    TableHead,
    TableRow,
    TableHeader,
    TableBody,
    TableCell,
    TableToolbar,
    TableToolbarContent,
    Button,
    TableContainer,
} from '@carbon/react';
import { PendingFilled, TaskComplete, WarningAlt } from "@carbon/icons-react";
const TableComponent = ({ rows = [], headers = [], hasTableAction = false, toolbarAction, onRowClick, onToolbarAction }) => {
    return (
        rows && rows.length > 0 ?
            <TableContainer>
                {
                    hasTableAction && <TableToolbar>
                        <TableToolbarContent>
                            <Button onClick={() => onToolbarAction()}>{toolbarAction}</Button>
                        </TableToolbarContent>
                    </TableToolbar>
                }
                <Table aria-label="Simple Static Data Table" experimentalAutoAlign>
                    <TableHead>
                        <TableRow>
                            {headers.map((header) => (
                                <TableHeader key={header.key}>
                                    {header.header}
                                </TableHeader>
                            ))}
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {
                            rows.map((row) => (
                                <TableRow
                                    key={row.id}
                                    onClick={() => !row.disabled && onRowClick(row)}
                                    style={{ cursor: 'pointer' }}
                                    className={
                                        row.disabled === true
                                            ? 'disabled-row'
                                            : row.status === 'Overdue'
                                                ? 'error-row'
                                                : ''
                                    }
                                >
                                    {/* Explicitly map each key from your header contract */}
                                    {headers.map((header) => (
                                        <TableCell key={`${row.id}-${header.key}`}>
                                            {
                                                header.key === 'status' &&
                                                <span style={{ marginRight: '0.5rem' }}>
                                                    {
                                                        row[header.key] === 'Done' && <TaskComplete style={{ fill: "#24A148" }} />
                                                    }
                                                    {
                                                        row[header.key] === 'Upcoming' && <PendingFilled style={{ fill: "#f1c21b" }} />
                                                    }
                                                    {
                                                        row[header.key] === 'Overdue' && <WarningAlt style={{ fill: "#da1e28" }} />
                                                    }
                                                </span>
                                            }
                                            {row[header.key]}
                                        </TableCell>
                                    ))}
                                </TableRow>
                            ))
                        }
                    </TableBody>
                </Table>
            </TableContainer>
            : <div>
                No data available
            </div>
        // <DataTable rows={rows} headers={headers}>
        //     {({ rows, headers, getHeaderProps, getRowProps, getTableProps }) => (
        //         <TableContainer title="Carbon Data Table" description="Data loaded from a JS file.">
        //             <Table {...getTableProps()}>
        //                 <TableHead>
        //                     <TableRow>
        //                         {headers.map((header) => (
        //                             <TableHeader {...getHeaderProps({ header })} key={header.key}>
        //                                 {header.header}
        //                             </TableHeader>
        //                         ))}
        //                     </TableRow>
        //                 </TableHead>
        //                 <TableBody>
        //                     {rows.map((row) => (
        //                         <TableRow {...getRowProps({ row })} key={row.id}> onClick={() => onRowClick(row.id)} 
        //                             {row.cells.map((cell) => (
        //                                 <TableCell key={cell.id}>{cell.value}</TableCell>
        //                             ))}
        //                         </TableRow>
        //                     ))}
        //                 </TableBody>
        //             </Table>
        //         </TableContainer>
        //     )}
        // </DataTable>
    );
};

export default TableComponent;
