import React, { useEffect, useState } from 'react';
import { StackNavigation } from './stackNavigation';
import { BottomTapNavigation } from './bottomTapNavigation';

export const RootNavigation = () => {

    const [isAutenticate, setIsAutenticate] = useState<boolean>(false);

    useEffect(() => {
        setTimeout(() => {
            setIsAutenticate(true);
        }, 7000);
    }, [isAutenticate]);

  return (
    isAutenticate ?
        <BottomTapNavigation/>
            :
        <StackNavigation/>
  );
};
