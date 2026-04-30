import { View, Image, StyleSheet, Alert } from 'react-native';

import Button from '../atoms/Button';
import BottomSpace from '../atoms/BottomSpace';

import {Variants} from '../types';

const SignUpView = ({onSignInView}) => {


const signUpHanlder = () => {
  Alert.alert('Signed In')
}

  return (
    <View style={styles.container}>
      <Image style={styles.img} source={require('../assets/Mashreq-Logo.png')} />
      <View style={{ justifyContent: 'flex-end'}}>
        <Button text={'Sign Up'} onPress={signUpHanlder} secondary/>
        <BottomSpace />
        <Button text={'I want to sign in'} variant={Variants.link} onPress={onSignInView}/>
      </View>
    </View>
  );
}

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

export default SignUpView;