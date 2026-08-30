import React from 'react';

const authlayout = (
    {
         children
    }:{
      children:React.ReactNode
    }
) => {
    return (
      
       <div className='bg-blue-600'>  {children}</div>
       
       
    );
};

export default authlayout;