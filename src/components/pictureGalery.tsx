/* eslint-disable react-native/no-inline-styles */
import React from 'react';
import { Image, ImageSourcePropType, View } from 'react-native';

interface PictureGaleryProps {
  url: ImageSourcePropType;
}

export const PictureGalery = ({url}: PictureGaleryProps) => {
  return (
      <View style={{margin: 5, alignItems: 'center'}}>
        <Image
          style={{ width: 187, height: 150, borderRadius: 8, borderWidth: 1, borderColor: 'black', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.8, shadowRadius: 2}}
          source={url}
          resizeMode="cover"
        />
      </View>
    );
};

