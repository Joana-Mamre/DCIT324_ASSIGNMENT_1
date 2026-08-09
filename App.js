
import { StyleSheet, Text, View, Image ,TextInput,ScrollView, TouchableOpacity} from 'react-native';
import person from './assets/person.png'
import vector from './assets/Vector.png'
import group from './assets/Group.png'
import young from './assets/young.png'
import youngdesk from './assets/youngdesk.png'
import architect from './assets/architect.jpg'
import exercise from  './assets/exercise.jpg'
import dab from     './assets/dab.jpg'
import cafe from './assets/cafe.jpg'
import girltime from './assets/girltime.jpg'

export default function App() {
  return (
    <View style={styles.container}>
     
     <View style={{display:'flex',justifyContent:'space-between', flexDirection:'row', width: 350, height: 60, alignItems: 'center', paddingTop: 20}}>

      <View style={{}}>
       <Text style={{color:'#000000',fontSize:'32'}}>Hello,  Devs</Text>
       <Text>14 tasks today</Text>
      </View>

      <View style={{width: 50, height: 52, borderRadius: 30, backgroundColor: 'white', display: 'flex', justifyContent: "center", alignItems: 'center'}}>
        <Image source={person}/>
      </View>

    </View>


    <View style={{display:'flex', width: 353, height: 49, flexDirection: 'row', justifyContent: 'space-between'}}>
      <View style={{}}>
        <TextInput placeholder='Search' style={{backgroundColor:'white',width:280, height:48,padding:20,borderRadius:14,borderWidth:1, position: 'relative', paddingHorizontal: 40}} ></TextInput>
        <Image style={{position: 'absolute', left: 10, top: 14}} source={vector}/>
      </View>
      <View>
        <Image source={group}/>
      </View>
    </View>


    <View style={{display:'flex', width: 350, height: 230}}>
      <View style={{}}>
      <Text style={{fontSize:20,fontWeight:'bold', textAlign: 'left'}}>Categories</Text>
      </View>



      <ScrollView horizontal style={{display: 'flex',flexDirection:'row'}}>

        <View style={{display: 'flex', gap: 30, flexDirection: 'row', alignItems: 'center'}}>

        <View style={{backgroundColor:'white',width:186,height:192,borderRadius:15, padding: 14}}>
        <View>
        <Text style={{fontSize:16,fontWeight:'bold'}}>Exercise</Text>
        <Text style={{fontSize: 12}}>12 Tasks</Text>
        </View>
        <View style={{backgroundColor: 'white', display: 'flex', justifyContent: 'center', alignItems: 'flex-end'}}>
        <Image source={young} />
        </View>
        </View>

        <View style={{backgroundColor:'white',width:186,height:192,borderRadius:15, padding: 14}}>
        <View>
        <Text style={{fontSize:16,fontWeight:'bold'}}>Study</Text>
        <Text style={{fontSize: 12}}>12 Tasks</Text>
        </View>
        <View style={{backgroundColor: 'white', display: 'flex', justifyContent: 'center', alignItems: 'flex-end'}}>
        <Image source={youngdesk} />
        </View>
        </View>    


         <View style={{backgroundColor:'white',width:186,height:192,borderRadius:15, padding: 14}}>
        <View>
        <Text style={{fontSize:16,fontWeight:'bold'}}>Exercise</Text>
        <Text style={{fontSize: 12}}>8 Tasks</Text>
        </View>
        <View style={{backgroundColor: 'white', display: 'flex', justifyContent: 'center', alignItems: 'flex-end', width: 151, height: 132 }}>
        <Image source={exercise} style={{width: 151, height: 130 ,objectFit: 'contain'}} />
        </View>
        </View>   


         <View style={{backgroundColor:'white',width:186,height:192,borderRadius:15, padding: 14}}>
        <View>
        <Text style={{fontSize:16,fontWeight:'bold'}}>Chat</Text>
        <Text style={{fontSize: 12}}>7 Tasks</Text>
        </View>
        <View style={{backgroundColor: 'white', display: 'flex', justifyContent: 'center', alignItems: 'flex-end', width: 151, height: 132 }}>
        <Image source={cafe} style={{width: 151, height: 130 ,objectFit: 'contain'}} />
        </View>
        </View>   
       


        <View style={{backgroundColor:'white',width:186,height:192,borderRadius:15, padding: 14}}>
        <View>
        <Text style={{fontSize:16,fontWeight:'bold'}}>Work</Text>
        <Text style={{fontSize: 12}}>12 Tasks</Text>
        </View>
        <View style={{backgroundColor: 'white', display: 'flex', justifyContent: 'center', alignItems: 'flex-end', width: 151, height: 132 }}>
        <Image source={architect} style={{width: 151, height: 130 ,objectFit: 'contain'}} />
        </View>
        </View>    

<View style={{backgroundColor:'white',width:186,height:192,borderRadius:15, padding: 14}}>
        <View>
        <Text style={{fontSize:16,fontWeight:'bold'}}>Girl time</Text>
        <Text style={{fontSize: 12}}>12 Tasks</Text>
        </View>
        <View style={{backgroundColor: 'white', display: 'flex', justifyContent: 'center', alignItems: 'flex-end', width: 151, height: 132 }}>
        <Image source={girltime} style={{width: 151, height: 130 ,objectFit: 'contain'}} />
        </View>
        </View>    


        <View style={{backgroundColor:'white',width:186,height:192,borderRadius:15, padding: 14}}>
        <View>
        <Text style={{fontSize:16,fontWeight:'bold'}}>Party</Text>
        <Text style={{fontSize: 12}}>2 Tasks</Text>
        </View>
        <View style={{backgroundColor: 'white', display: 'flex', justifyContent: 'center', alignItems: 'flex-end', width: 151, height: 132 }}>
        <Image source={dab} style={{width: 151, height: 130 ,objectFit: 'contain'}} />
        </View>
        </View>    
         
       </View>
        
      </ScrollView>
</View>

      <View style={{height: 400, width: 350, display: "flex", gap: 20}}>
        <View>
          <Text style={{fontSize:20,fontWeight:'bold', textAlign: 'left'}}>Ongoing Task</Text>
        </View>

       <ScrollView>
        <View style={{display: 'flex', gap: 10}}>
      <TouchableOpacity style={{height: 128, width: 354, borderWidth: 1, borderRadius: 15, borderColor: '#E8D1BA', display: 'flex', justifyContent: 'center', paddingLeft: 20, backgroundColor: 'white'}}>
        <Text style={{fontSize:16, fontWeight: '700'}}>Mobile App Development</Text>
      </TouchableOpacity>
  
      <TouchableOpacity style={{height: 128, width: 354, borderWidth: 1, borderRadius: 15, borderColor: '#E8D1BA', display: 'flex', justifyContent: 'center', paddingLeft: 20, backgroundColor: 'white'}}>
        <Text style={{fontSize:16, fontWeight: '700'}}>Web Development</Text>
      </TouchableOpacity>

      <TouchableOpacity style={{height: 128, width: 354, borderWidth: 1, borderRadius: 15, borderColor: '#E8D1BA', display: 'flex', justifyContent: 'center', paddingLeft: 20, backgroundColor: 'white'}}>
        <Text style={{fontSize:16, fontWeight: '700'}}>Push Ups</Text>
      </TouchableOpacity>

      <TouchableOpacity style={{height: 128, width: 354, borderWidth: 1, borderRadius: 15, borderColor: '#E8D1BA', display: 'flex', justifyContent: 'center', paddingLeft: 20, backgroundColor: 'white'}}>
        <Text style={{fontSize:16, fontWeight: '700'}}>Chat</Text>
      </TouchableOpacity>

      <TouchableOpacity style={{height: 128, width: 354, borderWidth: 1, borderRadius: 15, borderColor: '#E8D1BA', display: 'flex', justifyContent: 'center', paddingLeft: 20, backgroundColor: 'white'}}>
        <Text style={{fontSize:16, fontWeight: '700'}}>Party</Text>
      </TouchableOpacity>

      <TouchableOpacity style={{height: 128, width: 354, borderWidth: 1, borderRadius: 15, borderColor: '#E8D1BA', display: 'flex', justifyContent: 'center', paddingLeft: 20, backgroundColor: 'white'}}>
        <Text style={{fontSize:16, fontWeight: '700'}}>Exercise</Text>
      </TouchableOpacity>

      <TouchableOpacity style={{height: 128, width: 354, borderWidth: 1, borderRadius: 15, borderColor: '#E8D1BA', display: 'flex', justifyContent: 'center', paddingLeft: 20, backgroundColor: 'white'}}>
        <Text style={{fontSize:16, fontWeight: '700'}}>Study</Text>
      </TouchableOpacity>                              
      </View>
       </ScrollView>

    </View>


    
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F0E8',
    alignItems: 'center',
    justifyContent: 'space-evenly',
  
  },
});
