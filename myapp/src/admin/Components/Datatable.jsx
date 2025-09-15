import { DataGrid } from '@mui/x-data-grid';
import Paper from '@mui/material/Paper';
import useApi from '../../hooks/useApi';
import { Link } from 'react-router-dom';




const columns = [
  { field: 'id', headerName: 'ID', width: 70 },
  {
    field: "user",
    headerName: "User",
    width: 200,
    renderCell: (params)=>{
        return (
            <div className='flex items-center gap-2'>
                <img src={params.row.avatar} alt='avatar' className='w-[30px] h-[30px] rounded-full' />
                {params.row.name}
            </div>
        )
    }
  },
  { field: 'email', headerName: 'Email', width: 250 },
  { field: 'role', headerName: 'Role', width: 100 },
  {
    field: 'points',
    headerName: 'Points',
    type: 'number',
    width: 90,
  },
  {
    field: 'followers',
    headerName: 'Followers',
    type: 'number',
    width: 100,
  },
  {
    field: "suspended",
    headerName: "Status",
    width: 100,
    renderCell: (params)=>{
        return (
            <p><span className={params.row.suspended ? `text-red-600 bg-red-200 p-2 `: `text-green-600 bg-green-300 p-2 `}>{params.row.suspended ? "Suspended" : "Active"}</span></p>
        )
    }
  },
  
];



const paginationModel = { page: 0, pageSize: 5 };

function Datatable() {

    const {data: rows, deleteUser} = useApi("/businessUsers")

    const actionColumn = [
      {
      field: "action",
      headerName: "Action",
      width: 200,
      renderCell: (params,)=>{
          return (
              <div className='flex items-center gap-2 justify-between px-2 mb-2  '>
                <Link to={`/admin/users/${params.row.id}`}>
                <p>
                  <span className='ring ring-[var(--clr--secondary--100)] rounded shadow-md text-[var(--clr--secondary--100)] cursor-pointer py-3 px-6 '>View</span>
                </p>
                </Link>
                <p>
                  <span className='ring ring-[var(--clr--primary--200)] rounded shadow-md text-[var(--clr--primary--200)] cursor-pointer py-3 px-6 ' onClick={()=>deleteUser(params.row.id)}>Delete</span>
                </p>
              </div>
          )
      }
  }
]

    return (
        <div>
            <Paper sx={{ height: 400, width: '100%' }}>
                <DataGrid
                    rows={rows}
                    columns={columns.concat(actionColumn)}
                    initialState={{ pagination: { paginationModel } }}
                    pageSizeOptions={[5, 10]}
                    checkboxSelection
                    sx={{border: 0, }}
                />
            </Paper>
        </div>
    )
}

export default Datatable
