import { useState, useEffect } from 'react';
import {
  Box,
  Paper,
  Typography,
  Button,
  Alert,
  List,
  ListItem,
  ListItemText,
  Chip,
  CircularProgress,
  Tabs,
  Tab,
} from '@mui/material';
import { ElevatorDesign, ComplianceResult } from '@elevator-design/shared';
import { complianceAPI } from '../../services/api';

interface ComplianceCheckerProps {
  design: ElevatorDesign;
}

function ComplianceChecker({ design }: ComplianceCheckerProps) {
  const [adaResult, setAdaResult] = useState<ComplianceResult | null>(null);
  const [safetyResult, setSafetyResult] = useState<ComplianceResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [tab, setTab] = useState(0);

  const checkCompliance = async () => {
    setLoading(true);
    setError(null);
    try {
      const [adaResponse, safetyResponse] = await Promise.all([
        complianceAPI.checkADA(design),
        complianceAPI.checkSafety(design),
      ]);
      setAdaResult(adaResponse.data);
      setSafetyResult(safetyResponse.data);
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to check compliance');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (design) {
      checkCompliance();
    }
  }, [design]);

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'error':
        return 'error';
      case 'warning':
        return 'warning';
      case 'info':
        return 'info';
      default:
        return 'default';
    }
  };

  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h5" gutterBottom>
        Compliance Checking
      </Typography>

      {loading && (
        <Box sx={{ display: 'flex', justifyContent: 'center', p: 3 }}>
          <CircularProgress />
        </Box>
      )}

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

      {adaResult && safetyResult && (
        <>
          <Tabs value={tab} onChange={(_, newValue) => setTab(newValue)} sx={{ mb: 2 }}>
            <Tab label={`ADA Compliance (${adaResult.compliant ? 'Compliant' : 'Non-Compliant'})`} />
            <Tab label={`Safety Compliance (${safetyResult.compliant ? 'Compliant' : 'Non-Compliant'})`} />
          </Tabs>

          {tab === 0 && (
            <Box>
              <Box sx={{ mb: 2 }}>
                <Chip
                  label={adaResult.compliant ? 'Compliant' : 'Non-Compliant'}
                  color={adaResult.compliant ? 'success' : 'error'}
                  sx={{ mr: 2 }}
                />
                <Typography variant="body2" color="text.secondary">
                  {adaResult.violations.length} issue(s) found
                </Typography>
              </Box>

              {adaResult.violations.length > 0 && (
                <List>
                  {adaResult.violations.map((violation, index) => (
                    <ListItem key={index}>
                      <ListItemText
                        primary={
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Chip
                              label={violation.severity}
                              color={getSeverityColor(violation.severity) as any}
                              size="small"
                            />
                            <Typography variant="subtitle2">
                              {violation.affectedComponent}
                            </Typography>
                            {violation.code && (
                              <Typography variant="caption" color="text.secondary">
                                ({violation.code})
                              </Typography>
                            )}
                          </Box>
                        }
                        secondary={
                          <Box>
                            <Typography variant="body2">{violation.description}</Typography>
                            <Typography variant="body2" color="primary" sx={{ mt: 0.5 }}>
                              Recommendation: {violation.recommendation}
                            </Typography>
                          </Box>
                        }
                      />
                    </ListItem>
                  ))}
                </List>
              )}

              {adaResult.recommendations.length > 0 && (
                <Box sx={{ mt: 3 }}>
                  <Typography variant="h6" gutterBottom>Recommendations</Typography>
                  <List>
                    {adaResult.recommendations.map((rec, index) => (
                      <ListItem key={index}>
                        <ListItemText primary={rec} />
                      </ListItem>
                    ))}
                  </List>
                </Box>
              )}
            </Box>
          )}

          {tab === 1 && (
            <Box>
              <Box sx={{ mb: 2 }}>
                <Chip
                  label={safetyResult.compliant ? 'Compliant' : 'Non-Compliant'}
                  color={safetyResult.compliant ? 'success' : 'error'}
                  sx={{ mr: 2 }}
                />
                <Typography variant="body2" color="text.secondary">
                  {safetyResult.violations.length} issue(s) found
                </Typography>
              </Box>

              {safetyResult.violations.length > 0 && (
                <List>
                  {safetyResult.violations.map((violation, index) => (
                    <ListItem key={index}>
                      <ListItemText
                        primary={
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Chip
                              label={violation.severity}
                              color={getSeverityColor(violation.severity) as any}
                              size="small"
                            />
                            <Typography variant="subtitle2">
                              {violation.affectedComponent}
                            </Typography>
                            {violation.code && (
                              <Typography variant="caption" color="text.secondary">
                                ({violation.code})
                              </Typography>
                            )}
                          </Box>
                        }
                        secondary={
                          <Box>
                            <Typography variant="body2">{violation.description}</Typography>
                            <Typography variant="body2" color="primary" sx={{ mt: 0.5 }}>
                              Recommendation: {violation.recommendation}
                            </Typography>
                          </Box>
                        }
                      />
                    </ListItem>
                  ))}
                </List>
              )}

              {safetyResult.recommendations.length > 0 && (
                <Box sx={{ mt: 3 }}>
                  <Typography variant="h6" gutterBottom>Recommendations</Typography>
                  <List>
                    {safetyResult.recommendations.map((rec, index) => (
                      <ListItem key={index}>
                        <ListItemText primary={rec} />
                      </ListItem>
                    ))}
                  </List>
                </Box>
              )}
            </Box>
          )}
        </>
      )}

      <Box sx={{ mt: 3, display: 'flex', justifyContent: 'flex-end' }}>
        <Button variant="outlined" onClick={checkCompliance} disabled={loading}>
          Re-check Compliance
        </Button>
      </Box>
    </Paper>
  );
}

export default ComplianceChecker;


