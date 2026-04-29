import React from 'react'
import Page1_con from './page1_con'
import Image from './image'

export default function litter_con() {
  const arr = [
    {img : "https://plus.unsplash.com/premium_photo-1661499099653-c17637a9b294?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
     num: 1,
      buttonText: "Satisfide"
    },
    {img : "https://plus.unsplash.com/premium_photo-1681489987195-9df2a0926de5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nzd8fG1vYmlsZSUyMHBob25lJTIwd29tZW58ZW58MHx8MHx8fDA%3D",
     num: 2,
        buttonText: "Underserved"
    },
    {img : "https://plus.unsplash.com/premium_photo-1669879884807-07e0d1096fed?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8bW9iaWxlJTIwcGhvbmUlMjBtYW58ZW58MHx8MHx8fDA%3D",
     num: 3,
      buttonText: "Under banked"
    }
  ]
  return (
    <div className='flex justify-between items-center  rounded-lg m-10 p-5'>
      <Page1_con />
      {arr.map(function(ele,index){
        return (
          <div key={index} >
          <Image img={ele.img} num={ele.num} buttonText={ele.buttonText}/>
          </div>
        )
      })}
      
    </div>
  )
}
