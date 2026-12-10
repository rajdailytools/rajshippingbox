import React from 'react';
import {
  CourierRateCalculator,
  FreightCostCalculator,
  InternationalShippingCostCalculator,
  ShippingCostCalculator,
  ShippingProfitCalculator,
} from './CostCalculators';
import {
  CargoWeightConverter,
  CbmCalculator,
  ChargeableWeightCalculator,
  ContainerLoadingCalculator,
  PackagingSizeCalculator,
  VolumetricWeightCalculator,
} from './WeightVolumeCalculators';
import {
  CustomsDutyCalculator,
  DeliveryDateEstimator,
  DistanceCalculatorForShipping,
  ImportDutyCalculator,
  ShippingTimeCalculator,
} from './TimeDistanceCustomsCalculators';
import {
  ShippingLabelGenerator,
  TrackingNumberOrganizer,
} from './UtilityCalculators';

export const ToolCalculatorRenderer: React.FC<{ slug: string }> = ({ slug }) => {
  switch (slug) {
    case 'shipping-cost-calculator':
      return <ShippingCostCalculator />;
    case 'international-shipping-cost-calculator':
      return <InternationalShippingCostCalculator />;
    case 'courier-rate-calculator':
      return <CourierRateCalculator />;
    case 'volumetric-weight-calculator':
      return <VolumetricWeightCalculator />;
    case 'chargeable-weight-calculator':
      return <ChargeableWeightCalculator />;
    case 'freight-cost-calculator':
      return <FreightCostCalculator />;
    case 'container-loading-calculator':
      return <ContainerLoadingCalculator />;
    case 'cbm-calculator':
      return <CbmCalculator />;
    case 'cargo-weight-converter':
      return <CargoWeightConverter />;
    case 'delivery-date-estimator':
      return <DeliveryDateEstimator />;
    case 'shipping-time-calculator':
      return <ShippingTimeCalculator />;
    case 'distance-calculator-for-shipping':
      return <DistanceCalculatorForShipping />;
    case 'customs-duty-calculator':
      return <CustomsDutyCalculator />;
    case 'import-duty-calculator':
      return <ImportDutyCalculator />;
    case 'packaging-size-calculator':
      return <PackagingSizeCalculator />;
    case 'shipping-label-generator':
      return <ShippingLabelGenerator />;
    case 'tracking-number-organizer':
      return <TrackingNumberOrganizer />;
    case 'shipping-profit-calculator':
      return <ShippingProfitCalculator />;
    default:
      return null;
  }
};
