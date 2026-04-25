export const calculateMetrics = (
  devId,
  month,
  jira,
  prs,
  deployments,
  bugs
) => {
  const devIssues = jira.filter(
    i => i.developer_id === devId && i.month_done === month
  );

  const cycleTime =
    devIssues.length > 0
      ? devIssues.reduce((a, b) => a + b.cycle_time_days, 0) /
        devIssues.length
      : 0;

  const devPRs = prs.filter(
    p => p.developer_id === devId && p.month_merged === month
  );

  const prThroughput = devPRs.length;

  const devDeployments = deployments.filter(
    d =>
      d.developer_id === devId &&
      d.month_deployed === month &&
      d.environment === "Prod" &&
      d.status === "Success"
  );

  const deploymentFrequency = devDeployments.length;

  const leadTime =
    devDeployments.length > 0
      ? devDeployments.reduce((a, b) => a + b.lead_time_days, 0) /
        devDeployments.length
      : 0;

  const devBugs = bugs.filter(
    b =>
      b.developer_id === devId &&
      b.month_found === month &&
      b.escaped_to_prod
  );

  const bugRate =
    devIssues.length > 0 ? devBugs.length / devIssues.length : 0;

  return {
    cycleTime,
    prThroughput,
    deploymentFrequency,
    leadTime,
    bugRate
  };
};