import { Component } from 'react'

interface Exersice01State{
    userName: string,
}
export default class Exersice01 extends Component<{},Exersice01State> {
    constructor(props: {}){
        super(props);
        this.state = {
            userName: "Tạ Xuân Chiến"
        }
    }
    componentDidMount(): void {
        console.log("Components đã được mout");
    }
  render() {
    return (
      <div>
        <h2>{this.state.userName}</h2>
      </div>
    )
  }
}
