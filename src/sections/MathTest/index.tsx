"use client";

import { useState, useEffect } from "react";
import { useSetAtom } from "jotai";
import { resultsAtom } from "@/atoms/results";

import {
  Button,
  type ButtonProps,
  Card,
  CardContent,
  Container,
  Stack,
  Typography,
} from "@mui/material";
import { Equation } from "@/components/Equation";

import type { Equation as EquationType } from "@/types/Equation";

import { getEquations } from "@/utils/EquationsGenerator";
import type { GeneratorConfigProps } from "@/utils/EquationsGenerator/schema";
import { useMathStore } from "@/store";

const generateEquationsList = (config: GeneratorConfigProps) => {
  return getEquations(config).map((equation, index) => ({
    id: index + 1,
    equation: equation,
    isCorrect: false,
  }));
};

type MathTestProps = {
  generatedEquations?: EquationType[];
};

export default function MathTest({ generatedEquations }: MathTestProps) {
  const { config } = useMathStore();
  const [equations, setEquations] = useState(generatedEquations ?? []);
  const [showResults, setShowResults] = useState(false);
  const setGlobalResults = useSetAtom(resultsAtom);

  const buttonFormatting: Partial<ButtonProps> = {
    size: "large",
    variant: "contained",
  };

  const setCorrectAnswer = (id: number, value: boolean) => {
    const newEquations = equations?.map((equation) =>
      equation.id === id ? { ...equation, isCorrect: value } : { ...equation },
    );
    setEquations(newEquations);
  };

  const reset = () => {
    setEquations(generateEquationsList(config));
    setShowResults(false);
  };

  const calculateResults = (): string => {
    const result = `${((equations?.filter((equation) => equation.isCorrect).length * 100) / equations?.length).toFixed()} %`;
    setGlobalResults((prev) => [...prev, result]);
    return result;
  };

  useEffect(() => {
    setEquations(generateEquationsList(config));
    setShowResults(false);
    console.log("config changed", config);
  }, [config]);

  return (
    <Container fixed sx={{ my: 4 }}>
      <Card variant="outlined">
        <CardContent>
          <Typography variant="h4" align="center">
            Wyniki: {showResults ? calculateResults() : "..."}
          </Typography>
          <Stack
            spacing={2}
            useFlexGap
            direction="row"
            sx={{ flexWrap: "wrap", marginBottom: "2em" }}
          >
            {equations?.map((props) => (
              <Equation
                key={props.id}
                {...props}
                showResults={showResults}
                setCorrectAnswer={setCorrectAnswer}
              />
            ))}
          </Stack>
          {showResults ? (
            <Button {...buttonFormatting} onClick={() => reset()}>
              Reset
            </Button>
          ) : (
            <Button {...buttonFormatting} onClick={() => setShowResults(true)}>
              Sprawdź wynik
            </Button>
          )}
        </CardContent>
      </Card>
    </Container>
  );
}
