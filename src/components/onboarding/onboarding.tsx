import React, {useState} from "react";
import {useForm, SubmitHandler, useFieldArray, Controller} from "react-hook-form";

import {useUser} from "@clerk/nextjs";

import {
  Stepper,
  Button,
  Group,
  TextInput,
  Textarea,
  Select,
  Checkbox,
  FileInput,
  Box,
  LoadingOverlay,
  Text,
  Title,
  Paper,
  ActionIcon,
  NumberInput,
  MantineProvider,
} from "@mantine/core";
import {Trash} from "react-feather";

type TechStack = {
  technology: string;
  yearsOfExperience: number;
  description: string;
};

interface IEngineer {
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  techStack: TechStack[];
  professionalSummary: string;
  location: {
    currentLocation: "Sri Lanka" | "India" | "Malaysia";
    wouldLikeToMigrate: boolean;
  };
  resume: File | null;
}

export interface TEngineerInput extends Omit<IEngineer, "resume"> {
  createdDate: Date;
  userId: string;
  resume: string;
}

export function Onboarding() {
  const {user} = useUser();
  const [active, setActive] = useState(0);

  const {
    register,
    handleSubmit,
    control,
    trigger,
    formState: {errors},
  } = useForm<IEngineer>({
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phoneNumber: "",
      techStack: [
        {
          technology: "React",
          yearsOfExperience: 5,
          description: "Used in enterprise-level applications.",
        },
      ],
      professionalSummary: "",
      location: {
        currentLocation: "Sri Lanka",
        wouldLikeToMigrate: false,
      },
      resume: null,
    },
  });

  const {fields, append, remove} = useFieldArray({
    control,
    name: "techStack",
  });

  const onSubmit: SubmitHandler<IEngineer> = (data) => {
    const finalData: TEngineerInput = {
      ...data,
      resume: "",
      userId: user?.id as string,
      createdDate: new Date(),
    };

    console.log("Final Onboarding Data:", finalData);
  };

  const nextStep = async () => {
    let fieldsToValidate: (keyof IEngineer)[] | string[] = [];

    if (active === 0) {
      fieldsToValidate = ["firstName", "lastName", "email"];
    } else if (active === 1) {
      fieldsToValidate = ["professionalSummary"];
    } else if (active === 2) {
      fieldsToValidate = ["location.currentLocation"];
    } else if (active === 3) {
      fieldsToValidate = ["techStack"];
    }

    const isValid = await trigger(fieldsToValidate as any);
    if (isValid) {
      setActive((current) => (current < 4 ? current + 1 : current));
    }
  };

  const prevStep = () => setActive((current) => (current > 0 ? current - 1 : current));

  return (
    <Box className="text-sm">
      <Paper p="xl" radius="md" mx="auto" maw={900}>
        <Stepper active={active} onStepClick={setActive} allowNextStepsSelect={false}>
          <Stepper.Step label="Personal" description="Personal Information">
            <Box component="form" noValidate onSubmit={handleSubmit(onSubmit)} py="lg">
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
                  gap: "1.5rem",
                }}
              >
                <TextInput
                  label="First Name"
                  placeholder="e.g., Jane"
                  withAsterisk
                  {...register("firstName", {required: "First name is required"})}
                  error={errors.firstName?.message}
                />
                <TextInput
                  label="Last Name"
                  placeholder="e.g., Doe"
                  withAsterisk
                  {...register("lastName", {required: "Last name is required"})}
                  error={errors.lastName?.message}
                />
                <TextInput
                  label="Email Address"
                  placeholder="e.g., jane.doe@example.com"
                  withAsterisk
                  {...register("email", {
                    required: "Email is required",
                    pattern: {value: /^\S+@\S+$/i, message: "Invalid email"},
                  })}
                  error={errors.email?.message}
                />
                <TextInput
                  label="Phone Number"
                  placeholder="e.g., +94 77 123 4567"
                  {...register("phoneNumber")}
                  error={errors.phoneNumber?.message}
                />
              </div>
            </Box>
          </Stepper.Step>

          <Stepper.Step label="Details" description="Professional Details">
            <Box py="lg" style={{display: "flex", flexDirection: "column", gap: "1.5rem"}}>
              <Textarea
                label="Professional Summary"
                placeholder="A brief summary of your skills and experience..."
                withAsterisk
                autosize
                minRows={4}
                {...register("professionalSummary", {
                  required: "A summary is required",
                  maxLength: {value: 500, message: "Max 500 characters"},
                })}
                error={errors.professionalSummary?.message}
              />
              <Controller
                name="resume"
                control={control}
                render={({field}) => (
                  <FileInput
                    label="Resume"
                    placeholder="Click to upload (PDF, DOCX)"
                    accept=".pdf,.doc,.docx"
                    onChange={(file) => field.onChange(file)}
                    error={errors.resume?.message}
                  />
                )}
              />
            </Box>
          </Stepper.Step>

          <Stepper.Step label="Location" description="Your location">
            <Box py="lg" style={{display: "flex", flexDirection: "column", gap: "1.5rem"}}>
              <Controller
                name="location.currentLocation"
                control={control}
                render={({field}) => (
                  <Select
                    label="Current Location"
                    withAsterisk
                    data={[
                      {value: "Sri Lanka", label: "Sri Lanka"},
                      {value: "India", label: "India"},
                      {value: "Malaysia", label: "Malaysia"},
                    ]}
                    {...field}
                    error={errors.location?.currentLocation?.message}
                  />
                )}
              />
              <Controller
                name="location.wouldLikeToMigrate"
                control={control}
                render={({field}) => (
                  <Checkbox
                    label="Open to migration"
                    checked={field.value}
                    onChange={field.onChange}
                  />
                )}
                S
              />
            </Box>
          </Stepper.Step>

          <Stepper.Step label="Skills" description="Tech Stack">
            <p>Lets add some</p>
            <Box py="lg" style={{display: "flex", flexDirection: "column", gap: "1.5rem"}}>
              {fields.map((field, index) => (
                <Paper key={field.id} p="md" withBorder radius="md">
                  <Group justify="space-between" mb="sm">
                    <Text fw={500}>Skill #{index + 1}</Text>
                    <ActionIcon color="red" onClick={() => remove(index)} title="Remove skill">
                      <Trash size={18} />
                    </ActionIcon>
                  </Group>

                  <Group grow align="flex-start" mb="sm">
                    <TextInput
                      label="Technology"
                      placeholder="e.g., TypeScript"
                      withAsterisk
                      {...register(`techStack.${index}.technology`, {
                        required: "Technology name is required",
                      })}
                      error={errors.techStack?.[index]?.technology?.message}
                    />
                    <Controller
                      name={`techStack.${index}.yearsOfExperience`}
                      control={control}
                      rules={{
                        required: "Years are required",
                        min: {value: 0, message: "Must be 0 or more"},
                      }}
                      render={({field, fieldState}) => (
                        <NumberInput
                          {...field}
                          label="Years of Experience"
                          placeholder="e.g., 5"
                          withAsterisk
                          min={0}
                          error={fieldState.error?.message}
                        />
                      )}
                    />
                  </Group>

                  <Textarea
                    label="Description (Optional)"
                    placeholder="How you've used this technology..."
                    {...register(`techStack.${index}.description`)}
                    error={errors.techStack?.[index]?.description?.message}
                    autosize
                    minRows={2}
                  />
                </Paper>
              ))}
              <Button
                variant="outline"
                onClick={() =>
                  append({
                    technology: "",
                    yearsOfExperience: 0,
                    description: "",
                  })
                }
                mt="md"
                style={{alignSelf: "flex-start"}}
              >
                Add Skill
              </Button>
            </Box>
          </Stepper.Step>

          <Stepper.Completed>
            <Box p="lg" ta="center">
              <Title order={3}>You are one step closer</Title>
              <Text c="dimmed" mt="sm">
                You're all set. Please review your information and click submit.
              </Text>
            </Box>
          </Stepper.Completed>
        </Stepper>

        <Group>
          <div style={{display: "flex", width: "100%", justifyContent: "center", gap: "1.25rem"}}>
            <Button variant="default" onClick={prevStep} disabled={active === 0}>
              Back
            </Button>

            {active === 4 ? (
              <Button onClick={handleSubmit(onSubmit)}>Submit Profile</Button>
            ) : (
              <Button onClick={nextStep}>{active === 3 ? "Review & Submit" : "Next Step"}</Button>
            )}
          </div>
        </Group>
      </Paper>
    </Box>
  );
}
