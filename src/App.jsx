import React, { use, useEffect, useState } from 'react'
import { Card, Flex } from 'antd';
const { Meta } = Card;


export default function App() {
 const [data,setData] = useState([]);


 useEffect(()=>{
   fetch('https://dummyjson.com/products')
.then((res) => res.json())
.then((res) => {
 const json = res;
 setData(json.products);
 console.log(json);
 });
 },[]);


 return (
   <Flex wrap gap={"small"}>
     {data.map((i) => {
       return <Card
   hoverable
   variant="borderless"
   style={{ width: 240 }}
   cover={
     <img
       draggable={false}
       alt="example"
       src={i.images[0]}
     />
   }
 >
   <Meta title={i.title} description={i.description} />
 </Card>;
     })}
   </Flex>
 )
}