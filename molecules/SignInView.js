import { View, Image, StyleSheet, Alert } from 'react-native';
import TextInput from "react-native-text-input-interactive";

import Button from '../atoms/Button';
import BottomSpace from '../atoms/BottomSpace';

import { Variants } from '../types';

const SignInView = ({ onSignUpView }) => {
  const signInHanlder = () => {
    alert('Signed In');
  };

  return (
    <View style={styles.container}>
      <Image style={styles.img} source={require('../assets/Mashreq-Logo.png')} />
      <View style={{ justifyContent: 'flex-end' }}>
        <View>
          <TextInput onChangeText={(text: string) => {}} />
          <BottomSpace />
          <TextInput
            placeholder={'password'}
            onChangeText={(text: string) => {}}
          />
        </View>
        <BottomSpace />
        <BottomSpace />

        <Button text={'Sign In'} onPress={signInHanlder} secondary />
        <BottomSpace />
        <Button
          text={'Get started'}
          onPress={onSignUpView}
          variant={Variants.link}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  img: {
    alignSelf: 'center',
    width: 100,
    height: 100,
    marginBottom: 16
  },
  container: {
    height: '100%',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
  },
});

export default SignInView;
