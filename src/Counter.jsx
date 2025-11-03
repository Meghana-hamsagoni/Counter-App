import { Component } from "react";

export class Counter extends Component{
    constructor(){
        super();
        this.state={count:0}
    }
    increment(){
        this.setState({count:this.state.count+1})
    }
    decrement(){
        this.setState({count:this.state.count-1})
    }
    reset(){
        this.setState({count:0})
    }


    render(){
        return (
            <>
            <h3>The Count is: {this.state.count}</h3>
            <button onClick={()=>{this.increment()}}>Increment</button>
            <button onClick={()=>{this.decrement()}}>Decrement</button>
            <button onClick={()=>{this.reset()}}>Reset</button>
            </>
        )
    }
}