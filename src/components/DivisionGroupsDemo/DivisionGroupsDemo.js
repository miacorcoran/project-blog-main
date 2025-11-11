'use client';
import React from 'react';
import clsx from 'clsx';
import { LayoutGroup, motion } from 'framer-motion';
// Utility to generate a range of numbers
import { range } from '@/utils';
// Shared components
import Card from '@/components/Card';
import SliderControl from '@/components/SliderControl';
// Local component for displaying division equation
import Equation from './Equation';
import styles from './DivisionGroupsDemo.module.css';

// DivisionGroupsDemo Component
function DivisionGroupsDemo({
  numOfItems = 12,
  initialNumOfGroups = 1,
  includeRemainderArea,
}) {
  // Unique ID for this component instanc
  const id = React.useId();
  // State to track the current number of groups
  const [numOfGroups, setNumOfGroups] =
    React.useState(initialNumOfGroups);
  // Calculate how many items fit in each group (integer division)
  const numOfItemsPerGroup = Math.floor(
    numOfItems / numOfGroups
  );
  // Total number of items placed in complete groups
  const totalNumInGroups =
  numOfGroups * numOfItemsPerGroup;
  // Remainder of items if not evenly divisible
  const remainder = includeRemainderArea
    ? numOfItems % numOfGroups
    : null;

  // Determine CSS grid structure based on number of groups
  const gridStructure =
    numOfGroups < 4
      ? {
          gridTemplateColumns: `repeat(${numOfGroups}, 1fr)`,
        }
      : {
          gridTemplateColumns: '1fr 1fr',
          gridTemplateRows: '1fr 1fr',
        };

  return (
    <LayoutGroup>
    <Card as="section" className={styles.wrapper}>
      {/* Slider to control the number of groups */}
      <header className={styles.header}>
        <SliderControl
          label="Number of Groups"
          className={styles.slider}
          step={1}
          min={1}
          max={4}
          value={numOfGroups}
          onChange={(ev) =>
            setNumOfGroups(Number(ev.target.value))
          }
        />
      </header>
        
      {/* Main demo area */}
      <div className={styles.demoWrapper}>
          <div
            className={clsx(styles.demoArea)}
            style={gridStructure}
          >
           {/* Render each group */}
           {range(numOfGroups).map((groupIndex) => {
              const totalInPreviousGroups =
                groupIndex * numOfItemsPerGroup;

              return (
                <div
                  key={groupIndex}
                  className={styles.group}
                >
                  {/* Render items inside this group */}
                  {range(
                    totalInPreviousGroups,
                    totalInPreviousGroups +
                      numOfItemsPerGroup
                  ).map((index) => {
                    const layoutId = `${id}-${index}`;

                    return (
                      <motion.div
                        key={layoutId}
                        layoutId={layoutId}
                        className={styles.item}
                      />
                    );
                  })}
                  </div>
                );
              })}
          </div>     
        </div>

        {/* Optional remainder area */}
        {includeRemainderArea && (
          <div className={styles.remainderArea}>
            <p className={styles.remainderHeading}>
              Remainder Area
            </p>
            {/* Render leftover items in reverse order */}
            {range(totalNumInGroups, numOfItems)
              .reverse()
              .map((index) => {
                const layoutId = `${id}-${index}`;

                return (
                  <motion.div
                    key={layoutId}
                    layoutId={layoutId}
                    className={styles.item}
                  />
                );
              })}
          </div>
        )}
        {/* Display division equation at the bottom */}     
        <Equation
          dividend={numOfItems}
          divisor={numOfGroups}
          remainder={remainder}
        />
      </Card>
    </LayoutGroup>
  );
}

export default DivisionGroupsDemo;
