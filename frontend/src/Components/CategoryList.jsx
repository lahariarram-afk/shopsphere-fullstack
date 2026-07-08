import "./CategoryList.css";
function CategoryList({categories,selectedCategory,onSelectedCategory}){
    return (
        <div>
            <h2>Categories</h2>
            {categories.map((category)=>(
                <button key={category.id} 
                onClick={()=>onSelectedCategory(category.name)}
                className={
                    selectedCategory === category.name 
                    ? "active-category" :"category-btn"
                }
                >
                    {category.name}
                </button>
            ))}
        </div>
    )
}

export default CategoryList;