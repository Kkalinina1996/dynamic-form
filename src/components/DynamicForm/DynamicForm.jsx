// src/components/DynamicForm/DynamicForm.jsx

import React from 'react';
import { useForm, useWatch } from 'react-hook-form'; 
import styles from './DynamicForm.module.css'; 

function DynamicForm() {
  // 1. Initialize useForm
  const { 
    register,     
    handleSubmit, 
    control,      // Export control for useWatch hook
    formState: { errors } 
  } = useForm({
    defaultValues: { field1: '', field2: '' }
  });

  // 2. useWatch: Safely subscribe to 'field1' changes for conditional rendering
  const field1Value = useWatch({ 
    control,
    name: 'field1', 
    defaultValue: ''
  });

  // Conditional Logic
  const shouldShowField2 = field1Value && 
                           (field1Value.toUpperCase() === 'SHOW' || field1Value.toUpperCase() === 'RĀDĪT');

  // 3. Submission Handler
  const onSubmit = (data) => {
    console.log("Form submitted:", data);
    alert('Form submitted. Check the console for data.');
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={styles.container}>
      <h2>Dynamic Form (react-hook-form)</h2>
      
      {/* Field 1: Always Visible */}
      <div className={styles.formGroup}>
        <label htmlFor="field1">Field 1 (Enter 'SHOW' or 'RĀDĪT'):</label>
        <input
          id="field1"
          {...register("field1", { 
            required: "This field is required" 
          })}
          className={styles.input}
        />
        {errors.field1 && <p className={styles.error}>{errors.field1.message}</p>}
      </div>

      {/* Field 2: Dynamically Rendered */}
      {shouldShowField2 && (
        <div className={styles.formGroup}>
          <label htmlFor="field2">Field 2 (Now Visible):</label>
          <input
            id="field2"
            {...register("field2", { 
              required: "Field 2 is required when visible" 
            })}
            className={styles.input}
          />
          {errors.field2 && <p className={styles.error}>{errors.field2.message}</p>}
        </div>
      )}

      <button type="submit" className={styles.button}>
        Submit
      </button>
    </form>
  );
}

export default DynamicForm;