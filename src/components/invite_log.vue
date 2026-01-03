<template>
  <div class="invite_log_container">
    <van-nav-bar :title="$t('column.invitation_records')" placeholder safe-area-inset-top @click-left="goBack" left-arrow />
    <van-row>
      <van-col span="22" offset="1" class="invite_log_container_list">
        <van-list>
          <van-cell v-for="(item, index) in list" :key="index" class="invite_log_container_item" >
            <van-col span="5" class="invite_log_container_item_img">
              <van-image
                  width="15vw"
                  height="15vw"
                  round
                  fit="cover"
                  :src="item.head_image"
              />
            </van-col>
            <van-col span="9" class="invite_log_container_item_center">
              <van-col span="24" class="invite_log_container_item_name"> {{ item.nick_name }} </van-col>
              <van-col span="24" class="invite_log_container_item_coin">  <img src="../assets/img/coin.png"/> {{ item.coin }} </van-col>
            </van-col>
            <van-col span="10" class="invite_log_container_item_right">
              <van-col span="24" class="invite_log_container_item_day">
               <div> {{ $t('column.remaining')}} <span>{{ item.day }}</span> {{ $t('other.days') }}</div>
              </van-col>
              <van-col span="24" class="invite_log_container_item_time">
                {{ item.create_time }}
              </van-col>
            </van-col>
          </van-cell>
        </van-list>
      </van-col>
    </van-row>
  </div>
</template>

<script>
import axios from "axios";
import {Toast} from "vant";

export default {
  data() {
    return {
      list: []
    }
  },
  created() {
    this.get_list()
  },
  methods: {
    goBack() {
      this.$router.back()
    },
    get_list(){
      const token = this.$route.query.token
      axios.get(this.baseUrlApi + this.baseUrlPath + "?ctl=invite_vue&act=invite_earnings_list",{ params:{ token: token }}).then(res =>{
        console.log(res)
        if(res.data.status===1){
          this.list = res.data.data.list
        }else{
          Toast.fail(res.data.error);
        }
      })
    },
  }
}
</script>

<style scoped>

</style>