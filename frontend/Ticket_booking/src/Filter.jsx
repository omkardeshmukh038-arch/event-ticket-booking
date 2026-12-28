function Filter({category,setCategory}){
    return (
        <>
            <button className={"All"} onClick={()=> setCategory('All')}>All</button>
            <button className={"Musics"} onClick={()=> setCategory('Musics')}>Musics</button>
            <button className={"Sports"} onClick={()=> setCategory('Sports')}>Sports</button>
            <button className={"Tech"} onClick={()=> setCategory('Tech')}>Tech</button>
        </>
    )
}
export default Filter;