const Tile = ({value , onClick }) => {
        if(value===null){
            return(
                <div className="w-8 h-8 sm:w-20 sm:h-20 bg-transparent"></div>
            )
        }
        else{
            return(
                <div className="w-16 h-16 text-[16px] sm:w-20 sm:h-20 sm:text-2xl bg-rose-500 text-white flex items-center justify-center
                 font-bold hover:bg-rose-900 active:scale-95 transition select-none"
                onClick={onClick}>{value}</div>
            )
        }
}
 
export default Tile;