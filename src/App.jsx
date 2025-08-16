import './App.css'
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import MenuItem from '@mui/material/MenuItem';
import axios from 'axios';
import { useState } from 'react';



function App() {
  const searchBy = [
    {
      value: 'departement',
      label: 'Departement',
    },
    {
      value: 'id',
      label: 'ID',
    },
    {
      value: 'name',
      label: 'Name',
    }
  ];
  const [tableData, setTableData] = useState('');
  const URL = 'http://localhost:3002/fetchData';
  const handleSearch = async () => {
    const payload = {
      filterType,
      filterValue
    };
    const response = await axios.get(URL,{
      params: payload
    } );
    setTableData(response.data);
    console.log(response);
  };
  const [filterValue, setFiltertValue] = useState('');
  const [filterType, setFiltertType] = useState('');
  function handleFilterChange (e) {
    setFiltertType(e.target.value);
  }
  function handleSearchChange (e) {
    setFiltertValue(e.target.value);
  }



  return (
    <>
      <div className='filter-container'>
        <Box
          component="form"
          sx={{ '& .MuiTextField-root': { m: 1, width: '25ch' } }}
          noValidate
          autoComplete="off"
        >
          <div>
            <TextField
              id="outlined-select-currency"
              select
              label="Select"
              defaultValue="EUR"
              helperText="Please select Filter By"
              onChange={handleFilterChange}
            >
              {searchBy.map((option) => (
                <MenuItem key={option.value} value={option.value}>
                  {option.label}
                </MenuItem>
              ))}
            </TextField>
          </div>
        </Box>
        <Box
          component="form"
          sx={{ '& > :not(style)': { m: 1, width: '25ch' } }}
          noValidate
          autoComplete="off"
        >
          <TextField
            id="outlined-basic"
            label="Search Value"
            variant="outlined"
            onChange={handleSearchChange}
          />
        </Box>
      </div>
      <button onClick = {handleSearch}>Search</button>
      <div className = "table-container">
       <table border="1">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Designation</th>
            <th>Departement</th>
          </tr>
        </thead>
        <tbody>
          {tableData.length === 0 ? (
            <tr>
              <td colSpan="5">No Data</td>
            </tr>
          ) : (
            tableData.map((data) => (
              <tr key={data.id}>
                <td>{data.id}</td>
                <td>{data.name}</td>
                <td>{data.designation}</td>
                <td>{data.departement}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
      </div>
    </>
  )
}

export default App
