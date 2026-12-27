import { type Control, useController } from "react-hook-form";
import { Slider, Stack } from "@mui/material";
import { Remove, Add } from "@mui/icons-material";
import type { GeneratorConfigProps } from "@/utils/EquationsGenerator/schema";

export const SubtractionSlider = ({
  control,
}: {
  control: Control<GeneratorConfigProps>;
}) => {
  const {
    field: { value, onChange },
  } = useController({
    name: "equationsType",
    control,
  });

  const handleChange = (_event: Event, additionRatio: number) => {
    onChange([
      { type: "+", ratio: additionRatio },
      { type: "-", ratio: 100 - additionRatio },
    ]);
  };

  return (
    <Stack spacing={2} direction="row" sx={{ alignItems: "center", mb: 1 }}>
      <Remove />
      <Slider
        aria-label="Subtraction Slider"
        value={value.find((equation) => equation.type === "+")?.ratio}
        onChange={handleChange}
        min={0}
        max={100}
      />
      <Add />
    </Stack>
  );
};
