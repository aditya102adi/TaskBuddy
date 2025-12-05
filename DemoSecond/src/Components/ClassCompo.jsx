import { Component } from "react";

class ClassCompo extends Comment {
    render() {
        return(
            <h3> {this.props.nameKey} This is class Components</h3>
        )
    }
}
export default ClassCompo;