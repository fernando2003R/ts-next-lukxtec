import {
  Schema,
  Cond,
  Loop,
  Form,
  Return,
  Variables,
} from "@formity/react";

import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";



import {
  Screen,
  Step,
  Layout,
  Row,
  TextField,
  NumberField,
  MultiSelect,
  Listbox,
  Select,
  YesNo,
  NextButton,
  BackButton,
} from "../components/formMultiSteps";

import { MultiStep } from "../multi-step";

export type Values = [
  Form<{ name: string; surname: string; age: number }>,
  Form<{ softwareDeveloper: boolean }>,
  Cond<{
    then: [
      Variables<{
        languagesOptions: { value: string; label: string }[];
        questions: Record<string, string>;
      }>,
      Form<{ languages: string[] }>,
      Variables<{
        i: number;
        languagesRatings: { name: string; rating: string }[];
      }>,
      Loop<
        [
          Variables<{ language: string }>,
          Variables<{ question: string }>,
          Form<{ rating: string }>,
          Variables<{
            i: number;
            languagesRatings: { name: string; rating: string }[];
          }>,
        ]
      >,
      Return<{
        fullName: string;
        age: number;
        softwareDeveloper: true;
        languages: { name: string; rating: string }[];
      }>,
    ];
    else: [
      Form<{ interested: string }>,
      Return<{
        fullName: string;
        age: number;
        softwareDeveloper: false;
        interested: string;
      }>,
    ];
  }>,
];

export const schema: Schema<Values> = [
  {
    form: {
      values: () => ({
        name: ["", []],
        surname: ["", []],
        age: [20, []],
      }),
      render: ({ values, ...rest }) => (
        <Screen progress={{ total: 3, current: 1 }}>
          <MultiStep step="name" {...rest}>
            <Step
              defaultValues={values}
              resolver={zodResolver(
                z.object({
                  name: z
                    .string()
                    .min(1, { message: "Required" })
                    .max(20, { message: "Must be at most 20 characters" }),
                  surname: z
                    .string()
                    .min(1, { message: "Requerido" })
                    .max(20, { message: "Debe tener máximo 20 caracteres" }),
                  age: z
                    .number()
                    .min(18, { message: "Mínimo 18 años de edad" })
                    .max(99, { message: "Máximo 99 años de edad" }),
                }),
              )}
            >
              <Layout
                heading="Cuéntanos sobre ti"
                description="Nos gustaría conocerte mejor"
                fields={[
                  <Row
                    key="nameSurname"
                    items={[
                      <TextField key="name" name="name" label="Nombre" />,
                      <TextField
                        key="surname"
                        name="surname"
                        label="Apellido"
                      />,
                    ]}
                  />,
                  <NumberField key="age" name="age" label="Edad" />,
                ]}
                button={<NextButton>Siguiente</NextButton>}
              />
            </Step>
          </MultiStep>
        </Screen>
      ),
    },
  },
  {
    form: {
      values: () => ({
        softwareDeveloper: [true, []],
      }),
      render: ({ values, ...rest }) => (
        <Screen progress={{ total: 3, current: 2 }}>
          <MultiStep step="softwareDeveloper" {...rest}>
            <Step
              defaultValues={values}
              resolver={zodResolver(
                z.object({
                  softwareDeveloper: z.boolean(),
                }),
              )}
            >
              <Layout
                heading="¿Eres desarrollador de software?"
                description="Nos gustaría saber si eres desarrollador de software"
                fields={[
                  <YesNo
                    key="softwareDeveloper"
                    name="softwareDeveloper"
                    label="Desarrollador de Software"
                  />,
                ]}
                button={<NextButton>Siguiente</NextButton>}
                back={<BackButton />}
              />
            </Step>
          </MultiStep>
        </Screen>
      ),
    },
  },
  {
    cond: {
      if: ({ softwareDeveloper }) => softwareDeveloper,
      then: [
        {
          variables: () => ({
            languagesOptions: [
              { value: "js", label: "JavaScript" },
              { value: "py", label: "Python" },
              { value: "go", label: "Go" },
            ],
            questions: {
              js: "¿Qué calificación le darías al lenguaje JavaScript?",
            py: "¿Qué calificación le darías al lenguaje Python?",
            go: "¿Qué calificación le darías al lenguaje Go?",
            },
          }),
        },
        {
          form: {
            values: () => ({
              languages: [[], []],
            }),
            render: ({ inputs, values, ...rest }) => (
              <Screen progress={{ total: 3, current: 3 }}>
                <MultiStep step="languages" {...rest}>
                  <Step
                    defaultValues={values}
                    resolver={zodResolver(
                      z.object({
                        languages: z.array(z.string()),
                      }),
                    )}
                  >
                    <Layout
                      heading="¿Cuáles son tus lenguajes de programación favoritos?"
                      description="Nos gustaría saber cuál de los siguientes lenguajes de programación te gusta más"
                      fields={[
                        <MultiSelect
                          key="languages"
                          name="languages"
                          label="Languages"
                          options={inputs.languagesOptions}
                          direction="y"
                        />,
                      ]}
                      button={<NextButton>Siguiente</NextButton>}
                      back={<BackButton />}
                    />
                  </Step>
                </MultiStep>
              </Screen>
            ),
          },
        },
        {
          variables: () => ({
            i: 0,
            languagesRatings: [],
          }),
        },
        {
          loop: {
            while: ({ i, languages }) => i < languages.length,
            do: [
              {
                variables: ({ i, languages }) => ({
                  language: languages[i],
                }),
              },
              {
                variables: ({ questions, language }) => ({
                  question: questions[language],
                }),
              },
              {
                form: {
                  values: ({ language }) => ({
                    rating: ["love-it", [language]],
                  }),
                  render: ({
                    inputs,
                    values,
                    onNext,
                    onBack,
                    getState,
                    setState,
                  }) => (
                    <Screen
                      progress={{
                        total: 3 + inputs.languages.length,
                        current: 4 + inputs.i,
                      }}
                    >
                      <MultiStep
                        step={`rating-${inputs.language}`}
                        onNext={onNext}
                        onBack={onBack}
                        getState={getState}
                        setState={setState}
                      >
                        <Step
                          defaultValues={values}
                          resolver={zodResolver(
                            z.object({
                              rating: z.string(),
                            }),
                          )}
                        >
                          <Layout
                            heading={inputs.question}
                            description="Ya que dijiste que es uno de tus lenguajes favoritos, nos gustaría saber cuánto te gusta"
                            fields={[
                              <Select
                                key="rating"
                                name="rating"
                                label="Calificación"
                                options={[
                                  {
                                    value: "love-it",
                                    label: "Me encanta",
                                  },
                                  {
                                    value: "like-it-a-lot",
                                    label: "Me gusta mucho",
                                  },
                                  {
                                    value: "it-is-okay",
                                    label: "Está bien",
                                  },
                                ]}
                                direction="y"
                              />,
                            ]}
                            button={<NextButton>Siguiente</NextButton>}
                            back={<BackButton />}
                          />
                        </Step>
                      </MultiStep>
                    </Screen>
                  ),
                },
              },
              {
                variables: ({ i, languagesRatings, language, rating }) => ({
                  i: i + 1,
                  languagesRatings: [
                    ...languagesRatings,
                    { name: language, rating },
                  ],
                }),
              },
            ],
          },
        },
        {
          return: ({ name, surname, age, languagesRatings }) => ({
            fullName: `${name} ${surname}`,
            age,
            softwareDeveloper: true,
            languages: languagesRatings,
          }),
        },
      ],
      else: [
        {
          form: {
            values: () => ({
              interested: ["maybe", []],
            }),
            render: ({ values, ...rest }) => (
              <Screen progress={{ total: 3, current: 3 }}>
                <MultiStep step="interested" {...rest}>
                  <Step
                    defaultValues={values}
                    resolver={zodResolver(
                      z.object({
                        interested: z.string(),
                      }),
                    )}
                  >
                    <Layout
                      heading="¿Te interesaría aprender a programar?"
                      description="Tener habilidades de programación puede ser muy beneficioso"
                      fields={[
                        <Listbox
                          key="interested"
                          name="interested"
                          label="Interesado"
                          options={[
                            {
                              value: "maybe",
                              label: "Tal vez en otro momento.",
                            },
                            {
                              value: "yes",
                              label: "Sí, suena bien.",
                            },
                            {
                              value: "no",
                              label: "No, no es para mí.",
                            },
                          ]}
                        />,
                      ]}
                      button={<NextButton>Siguiente</NextButton>}
                      back={<BackButton />}
                    />
                  </Step>
                </MultiStep>
              </Screen>
            ),
          },
        },
        {
          return: ({ name, surname, age, interested }) => ({
            fullName: `${name} ${surname}`,
            age,
            softwareDeveloper: false,
            interested,
          }),
        },
      ],
    },
  },
];
