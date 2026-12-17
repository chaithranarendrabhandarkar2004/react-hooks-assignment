import React from 'react'

const ChildComponent = React.memo((props) => {
  return (
    <div >
      <p>{props.searchText}</p>
      <button onClick={props.handleSearch}>Search</button>
    </div>
  )
})

export default ChildComponent