function lap(pro){
    return(
        <div>
            <h1>
                this is my laptop component.
                the brand of laptop is {pro.brand}.
                the color is {pro.color}.
                the manufacturing year is{pro.year}
           </h1>
           <p>
            the ram is : {pro.con.ram} and ssd :{pro.con.ssd}
           </p>
        </div>
    )

}