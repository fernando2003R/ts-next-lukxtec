import { Return, Schema } from "@formity/react";
import { expry } from "./expry";

export type Values = [Return<unknown>];

export const schema = expry([
  {
    $schema$form: {
      values: {
        name: ["", []],
        surname: ["", []],
        age: [20, []],
      },
      render: {
        $jsx$screen: {
          progress: { total: 3, current: 1 },
          children: {
            $jsx$multiStep: {
              step: "name",
              onNext: "$$onNext",
              onBack: "$$onBack",
              getState: "$$getState",
              setState: "$$setState",
              children: {
                $jsx$step: {
                  defaultValues: "$$values",
                  resolver: {
                    $zod$resolver: {
                      $zod$object: {
                        name: {
                          $zod$string: [
                            {
                              type: "min",
                              args: 1,
                              text: "Requerido",
                            },
                            {
                              type: "max",
                              args: 20,
                              text: "Debe tener máximo 20 caracteres",
                            },
                          ],
                        },
                        surname: {
                          $zod$string: [
                            {
                              type: "min",
                              args: 1,
                              text: "Requerido",
                            },
                            {
                              type: "max",
                              args: 20,
                              text: "Debe tener máximo 20 caracteres",
                            },
                          ],
                        },
                        age: {
                          $zod$number: [
                            {
                              type: "min",
                              args: 18,
                              text: "Mínimo 18 años de edad",
                            },
                            {
                              type: "max",
                              args: 99,
                              text: "Máximo 99 años de edad",
                            },
                          ],
                        },
                      },
                    },
                  },
                  children: {
                    $jsx$layout: {
                      heading: "Cuéntanos sobre ti",
                      description: "Nos gustaría conocerte mejor",
                      fields: [
                        {
                          $jsx$row: {
                            key: "nameSurname",
                            items: [
                              {
                                $jsx$textField: {
                                  key: "name",
                                  name: "name",
                                  label: "Nombre",
                                },
                              },
                              {
                                $jsx$textField: {
                                  key: "surname",
                                  name: "surname",
                                  label: "Apellido",
                                },
                              },
                            ],
                          },
                        },
                        {
                          $jsx$numberField: {
                            key: "age",
                            name: "age",
                            label: "Edad",
                          },
                        },
                      ],
                      button: {
                        $jsx$nextButton: {
                          children: "Siguiente",
                        },
                      },
                    },
                  },
                },
              },
            },
          },
        },
      },
    },
  },
  {
    $schema$form: {
      values: {
        softwareDeveloper: [true, []],
      },
      render: {
        $jsx$screen: {
          progress: { total: 3, current: 2 },
          children: {
            $jsx$multiStep: {
              step: "softwareDeveloper",
              onNext: "$$onNext",
              onBack: "$$onBack",
              getState: "$$getState",
              setState: "$$setState",
              children: {
                $jsx$step: {
                  defaultValues: "$$values",
                  resolver: {
                    $zod$resolver: {
                      $zod$object: {
                        softwareDeveloper: {
                          $zod$boolean: [],
                        },
                      },
                    },
                  },
                  children: {
                    $jsx$layout: {
                      heading: "¿Eres desarrollador de software?",
                      description:
                        "Nos gustaría saber si eres desarrollador de software",
                      fields: [
                        {
                          $jsx$yesNo: {
                            key: "softwareDeveloper",
                            name: "softwareDeveloper",
                            label: "Desarrollador de Software",
                          },
                        },
                      ],
                      button: {
                        $jsx$nextButton: {
                          children: "Siguiente",
                        },
                      },
                      back: {
                        $jsx$backButton: {},
                      },
                    },
                  },
                },
              },
            },
          },
        },
      },
    },
  },
  {
    $schema$cond: {
      if: "$$softwareDeveloper",
      then: [
        {
          $schema$variables: {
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
          },
        },
        {
          $schema$form: {
            values: {
              languages: [[], []],
            },
            render: {
              $jsx$screen: {
                progress: { total: 3, current: 3 },
                children: {
                  $jsx$multiStep: {
                    step: "languages",
                    onNext: "$$onNext",
                    onBack: "$$onBack",
                    getState: "$$getState",
                    setState: "$$setState",
                    children: {
                      $jsx$step: {
                        defaultValues: "$$values",
                        resolver: {
                          $zod$resolver: {
                            $zod$object: {
                              languages: {
                                $zod$array: {
                                  $zod$string: [],
                                },
                              },
                            },
                          },
                        },
                        children: {
                          $jsx$layout: {
                            heading:
                              "¿Cuáles son tus lenguajes de programación favoritos?",
                            description:
                              "Nos gustaría saber cuáles de los siguientes lenguajes de programación te gustan más",
                            fields: [
                              {
                                $jsx$multiSelect: {
                                  key: "languages",
                                  name: "languages",
                                  label: "Lenguajes",
                                  options: "$$inputs.languagesOptions",
                                  direction: "y",
                                },
                              },
                            ],
                            button: {
                              $jsx$nextButton: {
                                children: "Siguiente",
                              },
                            },
                            back: {
                              $jsx$backButton: {},
                            },
                          },
                        },
                      },
                    },
                  },
                },
              },
            },
          },
        },
        {
          $schema$variables: {
            i: 0,
            languagesRatings: [],
          },
        },
        {
          $schema$loop: {
            while: { $lt: ["$$i", { $length: "$$languages" }] },
            do: [
              {
                $schema$variables: {
                  language: { $arrayElemAt: ["$$languages", "$$i"] },
                },
              },
              {
                $schema$variables: {
                  question: {
                    $getValue: { input: "$$questions", key: "$$language" },
                  },
                },
              },
              {
                $schema$form: {
                  values: {
                    rating: ["love-it", ["$$language"]],
                  },
                  render: {
                    $jsx$screen: {
                      progress: {
                        total: { $add: [3, "$$inputs.languages.length"] },
                        current: { $add: [4, "$$inputs.i"] },
                      },
                      children: {
                        $jsx$multiStep: {
                          step: {
                            $concat: ["rating", "-", "$$inputs.language"],
                          },
                          onNext: "$$onNext",
                          onBack: "$$onBack",
                          getState: "$$getState",
                          setState: "$$setState",
                          children: {
                            $jsx$step: {
                              defaultValues: "$$values",
                              resolver: {
                                $zod$resolver: {
                                  $zod$object: {
                                    rating: {
                                      $zod$string: [],
                                    },
                                  },
                                },
                              },
                              children: {
                                $jsx$layout: {
                                  heading: "$$inputs.question",
                                  description:
                                    "Ya que dijiste que es uno de tus lenguajes favoritos, nos gustaría saber qué tanto te gusta",
                                  fields: [
                                    {
                                      $jsx$select: {
                                        key: "rating",
                                        name: "rating",
                                        label: "Calificación",
                                        options: [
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
                                        ],
                                        direction: "y",
                                      },
                                    },
                                  ],
                                  button: {
                                    $jsx$nextButton: {
                                      children: "Siguiente",
                                    },
                                  },
                                  back: {
                                    $jsx$backButton: {},
                                  },
                                },
                              },
                            },
                          },
                        },
                      },
                    },
                  },
                },
              },
              {
                $schema$variables: {
                  i: { $add: ["$$i", 1] },
                  languagesRatings: {
                    $concatArrays: [
                      "$$languagesRatings",
                      [{ name: "$$language", rating: "$$rating" }],
                    ],
                  },
                },
              },
            ],
          },
        },
        {
          $schema$return: {
            fullName: { $concat: ["$$name", " ", "$$surname"] },
            age: "$$age",
            softwareDeveloper: true,
            languages: "$$languagesRatings",
          },
        },
      ],
      else: [
        {
          $schema$form: {
            values: {
              interested: ["maybe", []],
            },
            render: {
              $jsx$screen: {
                progress: { total: 3, current: 3 },
                children: {
                  $jsx$multiStep: {
                    step: "interested",
                    onNext: "$$onNext",
                    onBack: "$$onBack",
                    getState: "$$getState",
                    setState: "$$setState",
                    children: {
                      $jsx$step: {
                        defaultValues: "$$values",
                        resolver: {
                          $zod$resolver: {
                            $zod$object: {
                              interested: {
                                $zod$string: [],
                              },
                            },
                          },
                        },
                        children: {
                          $jsx$layout: {
                            heading:
                              "¿Te interesaría aprender a programar?",
                            description:
                              "Tener habilidades de programación puede ser muy beneficioso",
                            fields: [
                              {
                                $jsx$listbox: {
                                  key: "interested",
                                  name: "interested",
                                  label: "Interesado",
                                  options: [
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
                                  ],
                                },
                              },
                            ],
                            button: {
                              $jsx$nextButton: {
                                children: "Siguiente",
                              },
                            },
                            back: {
                              $jsx$backButton: {},
                            },
                          },
                        },
                      },
                    },
                  },
                },
              },
            },
          },
        },
        {
          $schema$return: {
            fullName: { $concat: ["$$name", " ", "$$surname"] },
            age: "$$age",
            softwareDeveloper: false,
            interested: "$$interested",
          },
        },
      ],
    },
  },
]) as Schema<Values>;
