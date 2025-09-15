import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import useApi from '../../hooks/useApi';

import StarHalfOutlinedIcon from "@mui/icons-material/StarHalfOutlined";
import { Link } from 'react-router-dom';



function ProductTable() {
    const {data: rows} = useApi("/businesses")

    return (
        <div className='shadow-lg text-gray-600'>
            <TableContainer component={Paper}>
                <Table sx={{ minWidth: 650 }} aria-label="simple table">
                    <TableHead>
                    <TableRow>
                        <TableCell sx={{fontWeight:"bold", fontSize:"16px", color:"gray"}}>Tracking ID</TableCell>
                        <TableCell align="left" sx={{fontWeight:"bold", fontSize:"16px", color:"gray"}}>Business Name</TableCell>
                        <TableCell align="left" sx={{fontWeight:"bold", fontSize:"16px", color:"gray"}}>Business Rating</TableCell>
                        <TableCell align="left" sx={{fontWeight:"bold", fontSize:"16px", color:"gray"}}>Business Category</TableCell>
                        <TableCell align="left" sx={{fontWeight:"bold", fontSize:"16px", color:"gray"}}>Business Owner ID</TableCell>
                        <TableCell align="left" sx={{fontWeight:"bold", fontSize:"16px", color:"gray"}}>Edit Business</TableCell>
                    </TableRow>
                    </TableHead>
                    <TableBody>
                    {rows.map((row) => (
                        <TableRow
                        key={row.id}
                        sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
                        >
                        <TableCell component="th" scope="row">
                            {row.id}
                        </TableCell>
                        <TableCell align="left">
                            <div className='flex items-center gap-2'>
                                <img src={`.${row.img}`} className='w-[40px] h-[40px] rounded-full' />
                                <span>{row.name}</span>
                            </div>                            
                            </TableCell>
                        <TableCell align="left" display="flex" className='flex'>
                            <StarHalfOutlinedIcon className='text-[#ffc845]' />
                            <span>{row.rating}</span>
                        </TableCell>
                        <TableCell align="left" className='capitalize'>{row.categorySlug}</TableCell>
                        <TableCell align="left">{row.ownerId}</TableCell>
                        <TableCell align="left" >
                            <Link to={`${row.ownerId}/${row.id}/edit`}>
                            <span className='bg-[var(--clr--secondary--100)] py-4 px-6 text-white rounded font-semibold cursor-pointer hover:opacity-80 transition-all ease-in-out'>
                                Edit Business
                            </span>
                            </Link> 
                        </TableCell>
                        </TableRow>
                    ))}
                    </TableBody>
                </Table>
            </TableContainer>            
        </div>
    )
}

export default ProductTable
