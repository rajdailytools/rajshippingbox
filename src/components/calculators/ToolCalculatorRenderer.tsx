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
import {
  DomesticShippingCostCalculator,
  ExpressShippingCostCalculator,
  PackageDimensionConverter,
  PalletLoadCalculator,
  ShippingInsuranceCostCalculator,
} from './ExtraCalculatorsPart1';
import {
  CurrencyConversionCalculator,
  DeliveryCostPerKmCalculator,
  FuelCostForDeliveryCalculator,
  IncotermsReferenceHelper,
  InventoryHoldingCostCalculator,
  OrderFulfillmentCostCalculator,
  ShippingDocChecklistGenerator,
  ShippingRateComparisonCalculator,
  WarehouseStorageCostCalculator,
} from './ExtraCalculatorsPart2';
import {
  ContainerUtilizationCalculator,
  ExportCostCalculator,
  FclVsLclComparisonCalculator,
  FreightRatePerKgCalculator,
  PortHandlingCostEstimator,
  SeaFreightCalculator,
  ShippingCostPerUnitCalculator,
} from './ExtraCalculatorsPart3';
import {
  AirCargoChargeableWeightCalculator,
  AirFreightCalculator,
  InventoryTurnoverCalculator,
  RoadFreightCalculator,
  ShippingMarkupCalculator,
  TruckLoadCapacityCalculator,
  WarehouseSpaceCalculator,
} from './ExtraCalculatorsPart4';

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
    case 'domestic-shipping-cost-calculator':
      return <DomesticShippingCostCalculator />;
    case 'express-shipping-cost-calculator':
      return <ExpressShippingCostCalculator />;
    case 'shipping-insurance-cost-calculator':
      return <ShippingInsuranceCostCalculator />;
    case 'package-dimension-converter':
      return <PackageDimensionConverter />;
    case 'pallet-load-calculator':
      return <PalletLoadCalculator />;
    case 'delivery-cost-per-km-calculator':
      return <DeliveryCostPerKmCalculator />;
    case 'fuel-cost-for-delivery-calculator':
      return <FuelCostForDeliveryCalculator />;
    case 'warehouse-storage-cost-calculator':
      return <WarehouseStorageCostCalculator />;
    case 'inventory-holding-cost-calculator':
      return <InventoryHoldingCostCalculator />;
    case 'currency-conversion-calculator':
      return <CurrencyConversionCalculator />;
    case 'incoterms-reference-helper':
      return <IncotermsReferenceHelper />;
    case 'shipping-documentation-checklist-generator':
      return <ShippingDocChecklistGenerator />;
    case 'shipping-rate-comparison-calculator':
      return <ShippingRateComparisonCalculator />;
    case 'order-fulfillment-cost-calculator':
      return <OrderFulfillmentCostCalculator />;
    // 14 New Tools Completing All 15 Categories (46 Total)
    case 'shipping-cost-per-unit-calculator':
      return <ShippingCostPerUnitCalculator />;
    case 'export-cost-calculator':
      return <ExportCostCalculator />;
    case 'freight-rate-per-kg-calculator':
      return <FreightRatePerKgCalculator />;
    case 'sea-freight-calculator':
      return <SeaFreightCalculator />;
    case 'fcl-vs-lcl-comparison-calculator':
      return <FclVsLclComparisonCalculator />;
    case 'port-handling-cost-estimator':
      return <PortHandlingCostEstimator />;
    case 'container-utilization-calculator':
      return <ContainerUtilizationCalculator />;
    case 'air-freight-calculator':
      return <AirFreightCalculator />;
    case 'air-cargo-chargeable-weight-calculator':
      return <AirCargoChargeableWeightCalculator />;
    case 'truck-load-capacity-calculator':
      return <TruckLoadCapacityCalculator />;
    case 'road-freight-calculator':
      return <RoadFreightCalculator />;
    case 'warehouse-space-calculator':
      return <WarehouseSpaceCalculator />;
    case 'inventory-turnover-calculator':
      return <InventoryTurnoverCalculator />;
    case 'shipping-markup-calculator':
      return <ShippingMarkupCalculator />;
    default:
      return null;
  }
};
