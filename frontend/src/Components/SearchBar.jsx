function SearchBar({searchText,onSearchChange}){
    return (
        <div style={{margin:"20px"}}>
            <input type="text" placeholder="Search products..." value={searchText} 
                onChange={(e)=> onSearchChange(e.target.value)}
            />
        </div>
    );
}

export default SearchBar;