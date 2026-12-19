import '../models/diagnosis_result.dart';

/// Single source of truth for converting the backend's `risk_level`
/// string into a [RiskLevel]
RiskLevel parseRiskLevel(dynamic raw) {
  switch ((raw ?? '').toString().trim().toUpperCase()) {
    case 'HIGH':
    case 'CRITICAL':
      return RiskLevel.high;
    case 'MEDIUM':
    case 'MID':
      return RiskLevel.medium;
    default:
      return RiskLevel.low;
  }
}