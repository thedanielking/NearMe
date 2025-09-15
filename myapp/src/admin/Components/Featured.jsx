import PropTypes from 'prop-types';
import CircularProgress from '@mui/material/CircularProgress';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import { useEffect, useState } from 'react';
import MoreVertOutlinedIcon from "@mui/icons-material/MoreVertOutlined";
import KeyboardArrowUpOutlinedIcon from "@mui/icons-material/KeyboardArrowUpOutlined";
import KeyboardArrowDownOutlinedIcon from "@mui/icons-material/KeyboardArrowDownOutlined";

function CircularProgressWithLabel(props) {
  return (
    <Box sx={{ position: 'relative', display: 'inline-flex', }}>
      <CircularProgress variant="determinate" {...props} size={200} color='info' sx={{color: "var(--clr--secondary--100)"}} />
      <Box
        sx={{
          top: 0,
          left: 0,
          bottom: 0,
          right: 0,
          position: 'absolute',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Typography
          variant="caption"
          component="div"
          sx={{ color: 'text.secondary', fontSize:"40px" }}
        >
          {`${Math.round(props.value)}%`}
        </Typography>
      </Box>
    </Box>
  );
}

CircularProgressWithLabel.propTypes = {
  /**
   * The value of the progress indicator for the determinate variant.
   * Value between 0 and 100.
   * @default 0
   */
  value: PropTypes.number.isRequired,
};


function Featured() {
    const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prevProgress) => (prevProgress >= 100 ? 0 : prevProgress + 20));
    }, 700);
    return () => {
      clearInterval(timer);
    };
  }, []);
    return (
        <div className=' shadow-md p-4 space-y-8 lg:flex-2'>
            <div className='flex items-center justify-between'>
                <h2 className='text-lg font-semibold text-[var(--clr--secondary--100)]'>Total Revenue</h2>
                <MoreVertOutlinedIcon />
            </div>
            <div className='w-full flex flex-col items-center justify-center gap-2'>
                <CircularProgressWithLabel value={progress}  />
                <div className='space-y-2'>
                  <h3 className='text-gray-500 text-md'>Total sales made today</h3>
                  <p className='text-center text-[var(--clr--secondary--100)] text-2xl lg:text-3xl font-semibold tracking-wide'>$25.50K</p>
                </div>
            </div>
            <div>
              <h4 className='text-center text-gray-600'>Previous transactions</h4>
              <div className='flex justify-between items-center p-3'>
                <div className='flex flex-col items-center'>
                  <p className='text-gray-600'>Target</p>
                  <div className='text-green-600'>
                    <KeyboardArrowUpOutlinedIcon />
                    <span>$12.5k</span>
                  </div>
                </div>
                <div className='flex flex-col items-center'>
                  <p className='text-gray-600'>Last Week</p>
                  <div className='text-green-600'>
                    <KeyboardArrowUpOutlinedIcon />
                    <span>$10k</span>
                  </div>
                </div>
                <div className='flex flex-col items-center'>
                  <p className='text-gray-600'>Last Month</p>
                  <div className='text-[var(--clr--primary--200)]'>
                    <KeyboardArrowDownOutlinedIcon />
                    <span>$1.5k</span>
                  </div>
                </div>
              </div>
            </div>
        </div>
    )
}

export default Featured
