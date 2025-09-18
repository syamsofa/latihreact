import logo from './logo.svg';
import './App.css';
import React, { Component } from 'react';
import ReactTable from 'react'
import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
// import { defineConfig } from 'vite'
// import tailwindcss from '@tailwindcss/vite'
// import button from button
// import { Table } from 'antd';
class App extends Component {

  constructor(props) {
    super(props)
    this.state = { size: 100 }
  }
  render() {
    console.log(this.state)
    let rows = [];
    for (var i = 0; i < this.state.size; i++) {
      let rowID = `row${i}`
      let cell = []
      for (var idx = 0; idx < this.state.size; idx++) {
        let cellID = `cell${i}-${idx}`
        cell.push(<td key={cellID} id={cellID}></td>)
      }
      rows.push(<tr key={i} id={rowID}>{cell}</tr>)
    }
    // let Tabel = React.Table
    let heading = ["Name", "City", "Course"]
    let body = [[89, 2, 90], [4, 5, 6], [7, 8, 9], [8, 5, 9]]
    let isireact = [[1, 2]]
    const KolReact = [
      {
        width: 200,
        Header: "Time",
        accessor: "start"
      },
      {
        width: 300,
        Header: "Artist Name",
        accessor: "name",
        Cell: ({ cell }) => (
          <button>
          </button>
        )
      }
    ];
    const datadia = [
      {
        "nama": "heru",
        "alamat": "seso"
      },
      {
        "nama": "sofia",
        "alamat": "jepon"
      }

    ]
    const dataOk = [
      {
        "email": () => { return <Tombol /> },
        "firstname": "gowtham",
        "lastname": "ss",
        "password": "outlook010"
      },
      {
        "email": "ss@ss.com",
        "firstname": "ss",
        "lastname": "ss",
        "password": "ss"
      },
      {
        "email": "gow@gow.com",
        "firstname": "gow",
        "lastname": "gow",
        "password": "gow"
      }
    ];
    const handleDelete = (ok) => {
      alert(ok)
    }
    return (
      <Container>
        <Row>
          <Col>1 of 1</Col>
        </Row>
        <div>
          <Tombol />
        </div>
        <header>
          <div><Table className="App-header" heading={heading} body={body} /></div>

        </header>

        <table>
          <tr>
            <th>Email</th>
            <th>First Name</th>
            <th>Last Name</th>
            <th>Password</th>
          </tr>
          {dataOk.map(d => (
            <tr>
              <td>{d.email}</td>
              <td>{d.firstname}</td>
              <td>{d.lastname}</td>
              <td><button onClick={() => handleDelete(d.password)}>ok</button> {d.password}</td>
            </tr>
          ))}
        </table>

        <table>
          <tr>
            <th>OK</th>
            <th>alamat</th>

          </tr>
          {datadia.map(data => (
            <tr>
              <td>{data.nama}</td>
              <td>M</td>
            </tr>
          ))}
        </table>
        <Button variant="primary" type="submit">
          Submit
        </Button>
        <footer>
          Makan
        </footer>
      </Container>
    );
  }

}
const Tombol = () => {
  const handleClick = () => {
    alert(88989898)
  }
  return (
    <div>
      <button className='tombol' type="button" onClick={handleClick}>
        Click Me
      </button>
    </div>
  )
}
class Table extends Component {
  render() {
    let heading = this.props.heading;
    let body = this.props.body;
    return (
      <table style={{ width: 500 }}>
        <thead>
          <tr>
            {heading.map((head, headID) => (
              <th key={headID}>{head}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {body.map((rowContent, rowID) => (
            <TableRow
              rowContent={rowContent}
              key={rowID}
            />
          ))}
        </tbody>
      </table>
    );
  }
}

class TableRow extends Component {
  render() {
    let row = this.props.rowContent;
    return (
      <tr>
        {row.map((val, rowID) => (
          <td key={rowID}>{val}</td>
        ))}
      </tr>
    );
  }
}
export default App;
