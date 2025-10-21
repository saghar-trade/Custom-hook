import React from "react";
import { useState } from "react";
export default function useForm(init) {
  const [Field, setField] = useState(init);
  function handleChange(e) {
    const { target } = e;
    setField({
      ...Field,
      [target.name]: target.value,
    });
  }
  return { Field, handleChange };
}
