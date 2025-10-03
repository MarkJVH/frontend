import React, { useEffect, useState } from "react";
import {
  Container,
  Paper,
  TextField,
  Checkbox,
  FormControlLabel,
  Button,
} from "@mui/material";

export default function TaskFields() {
  const paperStyle = {
    padding: "50px 20px",
    maxWidth: 600,
    margin: "20px auto",
  };

  const [description, setDescription] = useState("");
  const [done, setDone] = useState("");
  const [tasks, setTasks] = useState([]);

  const handleClick = (e) => {
    e.preventDefault();
    const task = { description, done };
    fetch("http://localhost:8080/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(task),
    }).then(() => fetchTasks());
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  function fetchTasks() {
    fetch("http://localhost:8080/tasks", { method: "GET" })
      .then((res) => res.json())
      .then((result) => {
        setTasks(result);
      });
  }

  return (
    <Container>
      <Paper elevation={3} style={paperStyle}>
        <form style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <TextField
            label="Description"
            variant="standard"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <FormControlLabel
            control={<Checkbox />}
            label="Done"
            checked={done}
            onChange={(e) => setDone(e.target.checked)}
          />
        </form>
        <Button variant="contained" onClick={handleClick}>
          Submit
        </Button>
      </Paper>
      <Paper elevation={3} style={paperStyle}>
        <h1>Task List</h1>
        {tasks.map((task) => (
          <Paper
            elevation={6}
            style={{ margin: "10px", padding: "15px", textAlign: "left" }}
            key={task.id}
          >
            <div>Id: {task.id}</div>
            <div>Description: {task.description}</div>
            <FormControlLabel
              control={<Checkbox checked={task.done} />}
              label="Done"
            />
          </Paper>
        ))}
      </Paper>
    </Container>
  );
}
