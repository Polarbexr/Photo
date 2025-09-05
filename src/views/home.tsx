/* eslint-disable react-native/no-inline-styles */
import React from 'react';
import { Text, View } from 'react-native';
import { FlatList } from 'react-native';

import { Picture } from '../components/picture';

import { styles } from '../style/style';
import { Galery } from '../components/galery';
import { pictures } from '../assets/data/data';

export const HomeScreen = () => {

  return (
    <View style={{...styles.container}}>
      <Text style={{fontSize: 24, fontWeight: 800,marginLeft: 10}}>Features</Text>
      <FlatList
        data={pictures}
        horizontal={true}
        showsHorizontalScrollIndicator={false}
        renderItem={({item}) =>
          <Picture
            title={item.title}
            url={item.url}
          />
        }
      />
      <Galery/>
    </View>
  );
};
