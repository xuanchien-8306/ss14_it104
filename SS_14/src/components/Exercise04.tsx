import { Component } from 'react'

interface Exercise04State{
    company: string
}

export default class Exercise04 extends Component<{},Exercise04State> {
    constructor(props:{}){
        super(props);
        this.state ={
            company:"Học code để đi làm"
        }
    }

    handleChangeState = () =>{
        this.setState({
            company: "Học code sẽ thành công. Cố lên!!!"
        })
    }
    // Ngăn chặn render lại khi state thay đổi
    shouldComponentUpdate(nextProps: {}, nextState: Exercise04State) {
    console.log("State mới:", nextState.company);
    // Luôn return false để không render lại UI
    return false;
  }
    render() {
    return (
      <div>
        <h2>Slogan: {this.state.company}</h2>
        <button onClick={this.handleChangeState}>Change state</button>
      </div>
    )
  }
}
