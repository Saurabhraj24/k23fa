import React from "react";
class CarComponent extends React.component{
    constructor(props){
        super(props)
    }
    render(){
        return(
            <div>
                <h1>this is car Class Component. the model name is{this.props.name}</h1>
            </div>
        )
    }
}