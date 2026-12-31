import React from 'react'

function Statcard(props) {
  return (
   <div className="text-center border border-[#9B2F00] rounded-lg p-4 flex flex-col items-center gap-2">
    <h2 className="text-3xl font-bold text-[#9B2F00]">
        {props.value}
    </h2>
    <p className="text-sm text-[#59413A]">
        {props.label}
    </p>
</div>
  )
}

export default Statcard
