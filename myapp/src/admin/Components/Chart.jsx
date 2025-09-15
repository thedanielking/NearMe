import MoreVertOutlinedIcon from "@mui/icons-material/MoreVertOutlined";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, } from 'recharts';

const data = [
  {
    name: 'January',
    uv: 4000,
    pv: 2400,
    amt: 2400,
  },
  {
    name: 'February',
    uv: 3000,
    pv: 1398,
    amt: 2210,
  },
  {
    name: 'March',
    uv: 2000,
    pv: 9800,
    amt: 2290,
  },
  {
    name: 'April',
    uv: 2780,
    pv: 3908,
    amt: 2000,
  },
  {
    name: 'May',
    uv: 1890,
    pv: 4800,
    amt: 2181,
  },
  {
    name: 'June',
    uv: 2390,
    pv: 3800,
    amt: 2500,
  },
  {
    name: 'July',
    uv: 6490,
    pv: 4300,
    amt: 2100,
  },
];

function Chart({title, aspect}) {
    return (
        <div className='flex-6 space-y-3 p-4'>
            <div className='flex items-center justify-between'>
                <h2 className='text-lg font-semibold text-[var(--clr--secondary--100)]'>{title}</h2>
                <MoreVertOutlinedIcon />
            </div>
            <div className="w-4/5 h-4/5 m-auto">
              <ResponsiveContainer width="100%" aspect={aspect}>
                <BarChart width={730} height={250} data={data}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="pv" fill="var(--clr--secondary--100)" />
                    <Bar dataKey="uv" fill="var(--clr--primary--200)" />
                </BarChart>
              </ResponsiveContainer>
            </div>
        </div>
    )
}

export default Chart


