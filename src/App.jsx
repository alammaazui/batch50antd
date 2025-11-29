import React, { useEffect, useState } from 'react';
import { Button, Skeleton } from 'antd';
import Mytable from './Mytable';
const App = () => {
  let [ispending,setispending] = useState(true)
  useEffect(()=>{

    setTimeout(()=>{

      setispending(false)
    },3000)

  },[])
  return (
    <div>
        {ispending && <Skeleton/>}
    
         <Button type="primary" >Login</Button>
         <hr />
         <Mytable/>
    </div>
  );
}

export default App;
