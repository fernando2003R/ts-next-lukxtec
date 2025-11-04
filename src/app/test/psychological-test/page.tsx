'use client'

import { Formity, OnReturn, ReturnOutput } from "@formity/react";
import { Data } from "../../../components/formMultiSteps"
import React, { useCallback, useState } from 'react'
import {schema, Values} from '../../../schemas/schema'

const psychologicalTest = () => {
  const [values, setValues] = useState<ReturnOutput<Values> | null>(null);

  const onReturn = useCallback<OnReturn<Values>>((values) => {
    setValues(values);
  }, []);

  if (values) {
    return <Data data={values} onStart={() => setValues(null)} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex justify-center items-center pt-24 pb-8" >
      <div className="w-3/4 max-w-2xl">
      <Formity<Values> schema={schema} onReturn={onReturn}/>
      </div>
    </div>
  )
}

export default psychologicalTest