

const Component = ({tittle,func}) => {
  return (
    <div className='w-30 h-30 bg-blue-600 font-bold text-center'>
       <button onClick={func}>{tittle}</button>
    </div>
  )
}

export default Component