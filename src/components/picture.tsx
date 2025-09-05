/* eslint-disable react-native/no-inline-styles */
import React from 'react';
import { Image, View, Text, ImageSourcePropType } from 'react-native';

interface PictureProps {
  title: string;
  url: ImageSourcePropType;
  description?: string;
  author?: string
}

export const Picture = ({title, url, description, author}: PictureProps) => {

  return (
    <View style={{margin: 5,marginTop:10, marginBottom: 100}}>
      <Image
        style={{ width: 300, height: 250, borderRadius: 8, borderWidth: 1, borderColor: 'black', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.8, shadowRadius: 2}}
        source={url}
        resizeMode="cover"
      />
     <View>
        <Text style={{color: 'black', fontSize: 18, fontWeight: 'bold'}}>
          {title}
        </Text>
        <Text>
          {description}
        </Text>
        <Text>
          {author}
        </Text>
     </View>
    </View>
  );
};
