function settingsComponent(props) {
  return (
    <Page>
      <Section title="Your tasks">
        <TextInput
          label="Enter tasks (comma-separated)"
          settingsKey="taskItems"
        />
      </Section>
    </Page>
  );
}

registerSettingsPage(settingsComponent);
