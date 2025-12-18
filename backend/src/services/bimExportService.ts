/**
 * BIM Export Service
 * Generates IFC files for Revit/ArchiCAD integration
 */

import { ElevatorDesign, ElevatorModel, BIMExport } from '@elevator-design/shared';

/**
 * Generate IFC file for elevator design
 * Note: This is a simplified implementation. Full IFC generation requires
 * a comprehensive IFC library. This creates a basic IFC structure.
 */
export function generateIFC(design: ElevatorDesign): Buffer {
  const model = design.selectedModel;
  if (!model) {
    throw new Error('No elevator model selected for BIM export');
  }

  const dimensions = model.dimensions;
  const hoistwayWidth = (dimensions.hoistway.width.max || dimensions.hoistway.width.min) * 0.0254; // Convert to meters
  const hoistwayDepth = (dimensions.hoistway.depth.max || dimensions.hoistway.depth.min) * 0.0254;
  const carWidth = (dimensions.car.width.max || dimensions.car.width.min) * 0.0254;
  const carDepth = (dimensions.car.depth.max || dimensions.car.depth.min) * 0.0254;
  const pitDepth = (dimensions.pit.depth.max || dimensions.pit.depth.min) * 0.0254;
  const overheadClearance = (dimensions.overhead.clearance.max || dimensions.overhead.clearance.min) * 0.0254;
  const totalHeight = (design.buildingParameters.numberOfFloors * design.buildingParameters.interfloorDistance * 0.3048) + pitDepth + overheadClearance;

  // Generate basic IFC file structure
  // This is a simplified version - full IFC requires proper IFC schema implementation
  const ifcContent = `ISO-10303-21;
HEADER;
FILE_DESCRIPTION(('Elevator Design'),'2;1');
FILE_NAME('elevator-design.ifc','${new Date().toISOString()}','Elevator Design Software','Elevator Design Software','','','');
FILE_SCHEMA(('IFC4'));
ENDSEC;
DATA;
#1=IFCPROJECT('${generateGUID()}',#2,'Elevator Design Project',$,$,$,$,(#8),#9);
#2=IFCOWNERHISTORY(#3,#6,$,.NOCHANGE.,$,$,$,${Math.floor(Date.now() / 1000)});
#3=IFCPERSONANDORGANIZATION(#4,#5,$);
#4=IFCPERSON($,'Elevator','Design','Software',$,$,$,$,$);
#5=IFCORGANIZATION($,'Elevator Design Software',$,$,$);
#6=IFCAPPLICATION(#5,'1.0','Elevator Design Software','');
#7=IFCGEOMETRICREPRESENTATIONCONTEXT($,'Model',3,1.E-05,#10,$);
#8=IFCGEOMETRICREPRESENTATIONSUBCONTEXT('Body','Model',*,*,*,*,#7,$,.MODEL_VIEW.,$);
#9=IFCUNITASSIGNMENT((#11,#12,#13));
#10=IFCAXIS2PLACEMENT3D(#14,#15,#16);
#11=IFCSIUNIT(*,.LENGTHUNIT.,$,.METRE.);
#12=IFCSIUNIT(*,.AREAUNIT.,$,.SQUARE_METRE.);
#13=IFCSIUNIT(*,.VOLUMEUNIT.,$,.CUBIC_METRE.);
#14=IFCCARTESIANPOINT((0.,0.,0.));
#15=IFCDIRECTION((0.,0.,1.));
#16=IFCDIRECTION((1.,0.,0.));

/* Elevator Hoistway */
#100=IFCBUILDINGELEMENTPROXY('${generateGUID()}',#2,'Hoistway','Elevator Hoistway',$,#101,$,#102,'Elevator');
#101=IFCLOCALPLACEMENT(#7,#103);
#102=IFCPRODUCTDEFINITIONSHAPE($,$,(#104));
#103=IFCAXIS2PLACEMENT3D(#105,#15,#16);
#104=IFCSHAPEREPRESENTATION(#8,'Body','SweptSolid',(#106));
#105=IFCCARTESIANPOINT((0.,0.,0.));
#106=IFCEXTRUDEDAREASOLID(#107,#108,#109,${hoistwayDepth},${totalHeight});
#107=IFCRECTANGLEPROFILEDEF(.AREA.,$,#110,${hoistwayWidth},${hoistwayDepth});
#108=IFCAXIS2PLACEMENT3D(#111,#15,#16);
#109=IFCDIRECTION((0.,0.,1.));
#110=IFCCARTESIANPOINT((0.,0.));
#111=IFCCARTESIANPOINT((0.,0.,0.));

/* Elevator Car */
#200=IFCBUILDINGELEMENTPROXY('${generateGUID()}',#2,'Elevator Car','Elevator Car',$,#201,$,#202,'Elevator');
#201=IFCLOCALPLACEMENT(#7,#203);
#202=IFCPRODUCTDEFINITIONSHAPE($,$,(#204));
#203=IFCAXIS2PLACEMENT3D(#205,#15,#16);
#204=IFCSHAPEREPRESENTATION(#8,'Body','SweptSolid',(#206));
#205=IFCCARTESIANPOINT((0.,0.,${pitDepth}));
#206=IFCEXTRUDEDAREASOLID(#207,#208,#109,${carDepth},2.4);
#207=IFCRECTANGLEPROFILEDEF(.AREA.,$,#110,${carWidth},${carDepth});
#208=IFCAXIS2PLACEMENT3D(#209,#15,#16);
#209=IFCCARTESIANPOINT((0.,0.,0.));

/* Properties */
#300=IFCPROPERTYSET('${generateGUID()}',#2,'ElevatorProperties','Properties',(#301,#302,#303,#304,#305));
#301=IFCPROPERTYSINGLEVALUE('Manufacturer',$,IFCLABEL('${model.manufacturerId.toUpperCase()}'),$);
#302=IFCPROPERTYSINGLEVALUE('Series',$,IFCLABEL('${model.series}'),$);
#303=IFCPROPERTYSINGLEVALUE('Capacity',$,IFCREAL(${model.performance.capacity.max}),$);
#304=IFCPROPERTYSINGLEVALUE('Speed',$,IFCREAL(${model.performance.speed.max}),$);
#305=IFCPROPERTYSINGLEVALUE('Type',$,IFCLABEL('${model.type}'),$);

ENDSEC;
END-ISO-10303-21;
`;

  return Buffer.from(ifcContent, 'utf-8');
}

/**
 * Generate GUID for IFC entities
 */
function generateGUID(): string {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = Math.random() * 16 | 0;
    const v = c === 'x' ? r : (r & 0x3 | 0x8);
    return v.toString(16);
  });
}

/**
 * Create BIM export object
 */
export function createBIMExport(design: ElevatorDesign): BIMExport {
  const model = design.selectedModel;
  if (!model) {
    throw new Error('No elevator model selected');
  }

  const ifcData = generateIFC(design);

  return {
    format: 'ifc',
    data: ifcData,
    metadata: {
      modelId: model.id,
      manufacturer: model.manufacturerId,
      series: model.series,
      parameters: {
        capacity: model.performance.capacity.max,
        speed: model.performance.speed.max,
        type: model.type,
        hoistwayWidth: model.dimensions.hoistway.width.max || model.dimensions.hoistway.width.min,
        hoistwayDepth: model.dimensions.hoistway.depth.max || model.dimensions.hoistway.depth.min,
        carWidth: model.dimensions.car.width.max || model.dimensions.car.width.min,
        carDepth: model.dimensions.car.depth.max || model.dimensions.car.depth.min,
      },
    },
  };
}


