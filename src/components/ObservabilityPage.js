import React from 'react';
import { PageSection, Title } from '@patternfly/react-core';

const CONNECTIVITY_DESCRIPTION = 'Monitor metrics, logs, and traces for your gateways and policies.';
const DEV_PORTAL_DESCRIPTION = 'Monitor metrics, logs, and traces for your APIs usage.';

const ObservabilityPage = ({ context }) => {
  const description = context === 'connectivity' ? CONNECTIVITY_DESCRIPTION : DEV_PORTAL_DESCRIPTION;
  return (
    <PageSection variant="light">
      <Title headingLevel="h1" size="2xl">Observability</Title>
      <p style={{ marginTop: '16px', color: '#6a6e73' }}>{description}</p>
    </PageSection>
  );
};

export default ObservabilityPage;
