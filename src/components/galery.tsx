/* eslint-disable react-native/no-inline-styles */
import React from 'react';
import { FlatList, Text } from 'react-native';

import { pictures } from '../assets/data/data';
import { PictureGalery } from './pictureGalery';

export const Galery = () => {
  return (
    <>
      <Text style={{fontSize: 24, fontWeight: 800,marginLeft: 10}}>
        My Galery
      </Text>
      <FlatList
        data={pictures}
        showsVerticalScrollIndicator={false}
        numColumns={2}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({item}) =>
          <PictureGalery
            url={item.url}
          />
        }
      />
    </>
  );
};

