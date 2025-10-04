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

  // React hooks, om state te houden en updaten. Rechterkant is initiele waarde
  const [description, setDescription] = useState("");
  const [done, setDone] = useState(false);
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

  // Runt de eerste render, je zou variabelen erin kunnen stoppen om ook gebaseerd daarop te runnen.
  useEffect(() => {
    fetchTasks();
  }, []);

  async function fetchTasks() {
    const res = await fetch("http://localhost:8080/tasks");
    const data = await res.json();
    setTasks(data);
  }

  function handleLocalToggle(id, checked) {
    setTasks(
      tasks.map((t) => {
        if (t.id === id) {
          return { ...t, done: checked };
        } else {
          return t;
        }
      })
    );
  }

  // Await needed in case you're working with async function.
  async function updateTaskOnServer(updatedTask) {
    const res = await fetch(`http://localhost:8080/tasks/${updatedTask.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedTask),
    });

    if (!res.ok) {
      const error = await res.json();
      console.log(
        "Something went wrong while trying to update the task." + error
      );
    } else {
      await fetchTasks();
    }
  }

  async function deleteTaskOnServer(taskId) {
    const res = await fetch(`http://localhost:8080/tasks/${taskId}`, {
      method: "DELETE",
    });

    if (!res.ok) {
      const error = await res.json();
      console.log(
        "Something went wrong while trying to delete the task." + error
      );
    } else {
      await fetchTasks();
    }
  }

  return (
    <Container>
      <Paper elevation={3} style={paperStyle}>
        <h1>Create Task</h1>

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
            elevation={4}
            style={{ margin: "10px", padding: "15px", textAlign: "left" }}
            key={task.id}
          >
            <div>Id: {task.id}</div>
            <div>Description: {task.description}</div>
            <FormControlLabel
              control={
                <Checkbox
                  checked={task.done}
                  onChange={(e) => {
                    const updatedTask = { ...task, done: e.target.checked };
                    updateTaskOnServer(updatedTask);
                  }}
                />
              }
              label="Done"
            />
            <Button
              variant="contained"
              color="error"
              onClick={() => {
                deleteTaskOnServer(task.id);
              }}
            >
              Delete
            </Button>
          </Paper>
        ))}
      </Paper>
    </Container>
  );
}
