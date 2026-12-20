'use client';

import React from 'react';
import { BikeProduct } from '../../types/bike';
import { BreadcrumbsBar } from './BreadcrumbsBar';
import { ProductGallery } from './ProductGallery';
import { BuyBox } from './BuyBox';
import { FrameArchitectureSection } from './FrameArchitectureSection';
import { ComponentMatrixSection } from './ComponentMatrixSection';

interface BikeDetailPageContentProps {
  product: BikeProduct;
}

export const BikeDetailPageContent: React.FC<BikeDetailPageContentProps> = ({ product }) => {
  return (
    <div className="bg-void-black text-[#E5E2E1] flex flex-col">
      {/* 1. Technical Breadcrumbs & Metadata Bar */}
      <BreadcrumbsBar
        category={product.category}
        productName={product.name}
        sku={product.sku}
        frameMatrix={product.frameMatrix}
      />

      {/* 2. Main Product Cockpit (Gallery & Buy Box) */}
      <section className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 md:px-12 py-8 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Product Visualizer Gallery */}
          <div className="lg:col-span-7 w-full">
            <ProductGallery
              viewerVersion={product.gallery.viewerVersion}
              resolutionLabel={product.gallery.resolutionLabel}
              has360Spin={product.gallery.has360Spin}
              weightKg={product.quickTelemetry.weightKg}
              drivetrain={product.quickTelemetry.drivetrain}
              tireClearanceMm={product.quickTelemetry.tireClearanceMm}
              inspectionPoints={product.quickTelemetry.inspectionPoints}
              frameMatrix={product.frameMatrix}
              items={product.gallery.items}
            />
          </div>

          {/* Right Column: Buy Box & Biomechanical Selector */}
          <div className="lg:col-span-5 w-full">
            <BuyBox product={product} />
          </div>
        </div>
      </section>

      {/* 3. Engineering Section: Frame Architecture & CAD Geometry */}
      <FrameArchitectureSection
        productName={product.name}
        sku={product.sku}
        cadRevision={product.geometry.cadRevision}
        blueprintTitle={product.geometry.blueprintTitle}
        dinStandard={product.geometry.dinStandard}
        scale={product.geometry.scale}
        specs={product.geometry.specs}
        dxfDownloadUrl={product.geometry.dxfDownloadUrl}
      />

      {/* 4. Engineering Section: Factory Component Matrix */}
      <ComponentMatrixSection
        verifiedWeightKg={product.componentMatrix.verifiedWeightKg}
        weightNote={product.componentMatrix.weightNote}
        components={product.componentMatrix.components}
      />
    </div>
  );
};
