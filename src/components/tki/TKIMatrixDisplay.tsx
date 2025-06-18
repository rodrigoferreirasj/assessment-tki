
'use client';

import type { TKIScores, TKIProfileKey } from '@/lib/tki-definitions';
import { TKI_MODES } from '@/lib/tki-definitions';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface TKIMatrixDisplayProps {
  scores: TKIScores;
}

// Define constants for graph layout to ensure consistency
const GRAPH_AREA_TOP_OFFSET = 80; // Space above the graph boxes for labels/padding
const GRAPH_AREA_LEFT_OFFSET = 100; // Space to the left of graph boxes for labels/padding
const GRAPH_BOXES_WIDTH = 400; // Total width of the 2x2 grid of boxes
const GRAPH_BOXES_HEIGHT = 450; // Total height of the 3 rows of boxes
const BOX_WIDTH = GRAPH_BOXES_WIDTH / 2;
const BOX_HEIGHT = GRAPH_BOXES_HEIGHT / 3;

const AXIS_LABEL_OFFSET_MAJOR = 60; // How far the main axis titles (Assertiveness, Cooperativeness) are from the graph
const AXIS_LABEL_OFFSET_MINOR = 30; // How far the minor axis titles (Assertive, Uncooperative) are from the graph
const AXIS_LINE_THICKNESS = 'w-0.5'; // For Y-axis
const AXIS_LINE_THICKNESS_H = 'h-0.5'; // For X-axis

export function TKIMatrixDisplay({ scores }: TKIMatrixDisplayProps) {
  const totalAchievedScore = Object.values(scores).reduce((sum, score) => sum + score, 0);
  
  let maxPercentage = 0;
  const tkiModeDetails = TKI_MODES.map(mode => {
    const score = scores[mode.key];
    const percentage = totalAchievedScore > 0 ? Math.round((score / totalAchievedScore) * 100) : 0;
    if (percentage > maxPercentage) {
      maxPercentage = percentage;
    }
    
    const rawColor = `hsl(var(${mode.chartColorVar}))`;

    return {
      ...mode,
      score,
      percentage,
      rawColor,
    };
  });

  const getMode = (key: TKIProfileKey) => tkiModeDetails.find(m => m.key === key)!;

  const ModeBox = ({ modeKey, className }: { modeKey: TKIProfileKey; className?: string }) => {
    const mode = getMode(modeKey);
    const isDominant = mode.percentage === maxPercentage && maxPercentage > 0;
    const dominantBgStyle = isDominant 
      ? { backgroundColor: mode.rawColor.replace('hsl(', 'hsla(').replace(')', ', 0.15)') } 
      : {};
    const textColorClass = isDominant ? 'text-white' : 'text-foreground';

    return (
      <div
        className={cn(
          "border-[6px] p-2 flex flex-col items-center justify-center text-center TKIMatrixDisplay__ModeBox",
          className,
          isDominant ? 'TKIMatrixDisplay__ModeBox--dominant' : ''
        )}
        style={{ 
          borderColor: mode.rawColor, 
          ...dominantBgStyle, 
          width: `${BOX_WIDTH}px`, 
          height: `${BOX_HEIGHT}px` 
        }}
      >
        <span className={cn(
            "text-[10px] sm:text-xs font-semibold uppercase",
            isDominant ? 'text-white' : ''
          )} 
          style={isDominant ? {} : { color: mode.rawColor }}
        >
          {mode.label}
        </span>
        <span className={cn(
            "text-lg sm:text-xl font-bold mt-1",
            textColorClass
          )}
        >
          {mode.percentage}%
        </span>
      </div>
    );
  };
  
  // Calculate total dimensions for the relative container based on offsets and graph size
  const relativeContainerWidth = GRAPH_AREA_LEFT_OFFSET + GRAPH_BOXES_WIDTH + AXIS_LABEL_OFFSET_MINOR + 20; // Added some padding on right
  const relativeContainerHeight = GRAPH_AREA_TOP_OFFSET + GRAPH_BOXES_HEIGHT + AXIS_LABEL_OFFSET_MAJOR + 20; // Added some padding on bottom

  return (
    <Card className="w-full shadow-xl overflow-hidden">
      <CardHeader>
        <CardTitle className="font-headline text-2xl text-primary">Seu Perfil TKI Visualizado</CardTitle>
        <CardDescription>
          Seu estilo de lidar com conflitos no modelo Thomas-Kilmann. Os valores indicam o percentual de cada modo em relação ao seu perfil total.
          O(s) modo(s) com maior percentual é(são) destacado(s) com preenchimento e texto em branco.
        </CardDescription>
      </CardHeader>
      <CardContent className="p-6 sm:p-8 flex justify-center items-center min-h-[750px]">
        <div 
            className="relative" 
            style={{ 
              width: `${relativeContainerWidth}px`, 
              height: `${relativeContainerHeight}px` 
            }}
        >
          
          {/* Y-Axis Labels and Line */}
          <div 
            className="absolute transform -translate-y-1/2 -rotate-90 whitespace-nowrap origin-center text-sm font-bold text-muted-foreground select-none TKIMatrixDisplay__AxisLabel"
            style={{ 
              top: `${GRAPH_AREA_TOP_OFFSET + GRAPH_BOXES_HEIGHT / 2}px`, 
              left: `${GRAPH_AREA_LEFT_OFFSET - AXIS_LABEL_OFFSET_MAJOR}px` 
            }}
          >
            ASSERTIVENESS
          </div>
          <div 
            className="absolute transform -translate-y-1/2 -rotate-90 whitespace-nowrap origin-center text-xs font-semibold text-muted-foreground select-none TKIMatrixDisplay__AxisLabel"
            style={{ 
              top: `${GRAPH_AREA_TOP_OFFSET + BOX_HEIGHT / 2}px`, 
              left: `${GRAPH_AREA_LEFT_OFFSET - AXIS_LABEL_OFFSET_MINOR}px`
            }}
          >
            ASSERTIVE
          </div>
          <div 
            className="absolute transform -translate-y-1/2 -rotate-90 whitespace-nowrap origin-center text-xs font-semibold text-muted-foreground select-none TKIMatrixDisplay__AxisLabel"
            style={{ 
              top: `${GRAPH_AREA_TOP_OFFSET + BOX_HEIGHT * 2 + BOX_HEIGHT / 2}px`, 
              left: `${GRAPH_AREA_LEFT_OFFSET - AXIS_LABEL_OFFSET_MINOR}px`
            }}
          >
            UNASSERTIVE
          </div>
          <div 
            className={cn("absolute bg-foreground TKIMatrixDisplay__AxisLine", AXIS_LINE_THICKNESS)}
            style={{
              top: `${GRAPH_AREA_TOP_OFFSET}px`,
              left: `${GRAPH_AREA_LEFT_OFFSET}px`,
              height: `${GRAPH_BOXES_HEIGHT}px`
            }}
          ></div>

          {/* X-Axis Labels and Line */}
          <div 
            className="absolute -translate-x-1/2 whitespace-nowrap text-sm font-bold text-muted-foreground select-none TKIMatrixDisplay__AxisLabel"
            style={{ 
              top: `${GRAPH_AREA_TOP_OFFSET + GRAPH_BOXES_HEIGHT + AXIS_LABEL_OFFSET_MAJOR - 10}px`, // Adjusted for better spacing
              left: `${GRAPH_AREA_LEFT_OFFSET + GRAPH_BOXES_WIDTH / 2}px`
            }}
          >
            COOPERATIVENESS
          </div>
           <div 
            className="absolute -translate-x-1/2 whitespace-nowrap text-xs font-semibold text-muted-foreground select-none TKIMatrixDisplay__AxisLabel"
            style={{ 
              top: `${GRAPH_AREA_TOP_OFFSET + GRAPH_BOXES_HEIGHT + AXIS_LABEL_OFFSET_MINOR - 5}px`, // Adjusted for better spacing
              left: `${GRAPH_AREA_LEFT_OFFSET + BOX_WIDTH / 2}px`
            }}
          >
            UNCOOPERATIVE
          </div>
          <div 
            className="absolute -translate-x-1/2 whitespace-nowrap text-xs font-semibold text-muted-foreground select-none TKIMatrixDisplay__AxisLabel"
            style={{ 
              top: `${GRAPH_AREA_TOP_OFFSET + GRAPH_BOXES_HEIGHT + AXIS_LABEL_OFFSET_MINOR - 5}px`, // Adjusted for better spacing
              left: `${GRAPH_AREA_LEFT_OFFSET + BOX_WIDTH + BOX_WIDTH / 2}px`
            }}
          >
            COOPERATIVE
          </div>
          <div 
            className={cn("absolute bg-foreground TKIMatrixDisplay__AxisLine", AXIS_LINE_THICKNESS_H)}
            style={{
              top: `${GRAPH_AREA_TOP_OFFSET + GRAPH_BOXES_HEIGHT}px`,
              left: `${GRAPH_AREA_LEFT_OFFSET}px`,
              width: `${GRAPH_BOXES_WIDTH}px`
            }}
          ></div>
          
          {/* Graph Boxes Container */}
          <div 
            className="absolute"
            style={{
              top: `${GRAPH_AREA_TOP_OFFSET}px`,
              left: `${GRAPH_AREA_LEFT_OFFSET}px`,
              width: `${GRAPH_BOXES_WIDTH}px`,
              height: `${GRAPH_BOXES_HEIGHT}px`
            }}
          >
            <div className="absolute top-0 left-0">
              <ModeBox modeKey="competing" />
            </div>
            <div 
              className="absolute top-0"
              style={{ left: `${BOX_WIDTH}px` }}
            >
              <ModeBox modeKey="collaborating" />
            </div>

            <div 
              className="absolute"
              style={{ top: `${BOX_HEIGHT}px`, left: `${BOX_WIDTH / 2}px` }}
            >
              <ModeBox modeKey="compromising" />
            </div>
            
            <div 
              className="absolute"
              style={{ top: `${BOX_HEIGHT * 2}px`, left: `0px` }}
            >
              <ModeBox modeKey="avoiding" />
            </div>
            <div 
              className="absolute"
              style={{ top: `${BOX_HEIGHT * 2}px`, left: `${BOX_WIDTH}px` }}
            >
              <ModeBox modeKey="accommodating" />
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
