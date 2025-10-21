import React from "react";
import { useState } from "react";
import "./Form.css";
import useForm from "./useForm";

export default function Form() {
  // const [Email, setEmail] = useState("");
  // const [Password, setPassword] = useState("");
  const { Field, handleChange } = useForm({
    Email: "",
    Password: "",
  });
  return (
    <form>
      <div className="form-group">
        <label htmlFor="email">Email address</label>
        <input
          value={Field.Email}
          onChange={handleChange}
          type="email"
          name="Email"
          id="email"
          className="form-control"
          placeholder="Enter your email"
        />
      </div>

      <div className="form-group">
        <label htmlFor="password">Password</label>
        <input
          value={Field.Password}
          onChange={handleChange}
          type="password"
          name="Password"
          id="password"
          className="form-control"
          placeholder="Enter your password"
        />
      </div>

      <button type="submit" className="btn btn-info">
        Submit
      </button>
    </form>
  );
}
