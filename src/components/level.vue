<template>
  <div id="level">
    <van-row>
      <van-col span="24" class="level_top_bg">
        <van-col span="24">
          <van-nav-bar
              title="Level"
              left-arrow
              placeholder
              safe-area-inset-top
              class="level_top_bg_bar"
              @click-left="onClickLeft"
          >
            <template #right>
              <van-icon name="info-o" color="#ffffff" size="20" v-if="article_text" @click="article_show=true"/>
            </template>
          </van-nav-bar>
          <van-col span="24" class="level_avatar_div">
            <van-col span="24" class="level_avatar">
              <van-image
                  round
                  width="4rem"
                  height="4rem"
                  fit="cover"
                  :src="userinfo.avatar"
              />
            </van-col>
            <van-col span="22" offset="1" class="level_icon" v-if="userinfo.user_level">
              <img :src="require('../assets/img/rank_'+userinfo.user_level+'.png')" alt="">
            </van-col>
          </van-col>
          <van-col span="22" offset="1" class="level_progress_top">
            <van-col span="3" class="level_progress_left">{{ level.leve_name }}</van-col>
            <van-col span="18" class="level_progress_centent">
              <van-progress :percentage="percentage" stroke-width="8" color="#FC6207" track-color="#ffffff" :show-pivot="false"/>
            </van-col>
            <van-col span="3" class="level_progress_rigt">{{ level.next_level_name }}</van-col>
          </van-col>
          <van-col span="22" offset="1" class="level_progress_exp">{{ $t('column.distance_to_upgrade',{ exp: level.score_exp }) }}</van-col>
        </van-col>
      </van-col>
      <van-col span="24">
        <van-col span="22" offset="1" class="noble_car_list_title"> {{ $t('column.vehicle') }} </van-col>
        <van-col span="22" offset="1">
            <van-col span="8" v-for="(t,i) in car_list" :key="i" class="noble_list_bg_height">
              <van-col span="22" offset="1" :class="t.is_show === 1 || t.is_receive === 1 ? 'noble_list_bg noble_list_bg2':'noble_list_bg'" @click="unlockBtn(t)">
                <van-col span="24" class="noble_list_img">
                  <img :src="t.img"/>
                </van-col>
                <van-col span="24" class="noble_list_days">{{ t.days }} {{ $t('other.days') }}</van-col>
                <van-col span="24" class="noble_list_name">{{ t.is_receive === 1 ? $t('column.unlocked') : $t('column.unlock') }} {{ t.leve_name }}</van-col>
                <van-col span="24" class="noble_list_lock" v-if="t.is_receive === 2">
                  <img src="../assets/img/level_lock.png"/>
                </van-col>
              </van-col>
            </van-col>
        </van-col>
      </van-col>
      <van-col span="24" class="frame_list">
        <van-col span="22" offset="1" class="noble_car_list_title"> {{ $t('column.frame') }} </van-col>
        <van-col span="22" offset="1">
          <van-col span="8" v-for="(t,i) in avatar_frame" :key="i" class="noble_list_bg_height">
            <van-col span="22" offset="1" :class="t.is_show === 1 || t.is_receive === 1 ? 'noble_list_bg noble_list_bg2':'noble_list_bg'" @click="unlockBtn(t)">
              <van-col span="24" class="noble_list_img">
                <div :id='"svga"+t.id' class="avatar_frame_svga"></div>
              </van-col>
              <van-col span="24" class="noble_list_days">{{ t.days }} {{ $t('other.days') }}</van-col>
              <van-col span="24" class="noble_list_name">{{ t.is_receive === 1 ? $t('column.unlocked') : $t('column.unlock') }} {{ t.leve_name }}</van-col>
              <van-col span="24" class="noble_list_lock" v-if="t.is_receive === 2">
                <img src="../assets/img/level_lock.png"/>
              </van-col>
            </van-col>
          </van-col>
        </van-col>
      </van-col>
      <van-popup v-model="article_show" round closeable :style="{ height: '70%',width: '90%' }">
        <van-col span="24" class="frame_popup_padding">
          <div v-html="article_text"></div>
        </van-col>

      </van-popup>
    </van-row>
  </div>
</template>

<script>

import '@/assets/css/style.css'
import axios from "axios";
import {Dialog, Toast} from "vant";
import SVGA from "svgaplayerweb";

export default {
  data() {
    return {
      article_show: false,
      userinfo: {
        id: undefined,
        avatar: undefined,
        nick_name: undefined,
        user_level: undefined
      },
      article_text: '',
      percentage: 0,
      car_list: [],
      avatar_frame: [],
      level: {}
    }
  },
  created() {
   this.convert()
  },
  methods: {
    SVGA() {
      this.$nextTick(()=>{

        this.avatar_frame.map((v,i)=>{
          //这里动态给ID，列表
          var player = new SVGA.Player('#svga'+v.id);
          var parser = new SVGA.Parser('#svga'+v.id);
          //这里使用动态加载的方式，加载tableData返回的svga源（例如：http://a.svga)
          parser.load(v.img, function(videoItem) {
            player.setVideoItem(videoItem);
            player.startAnimation();
          })
        })
      })
    },
    onClickLeft() {
      // 拦截关闭h5
      window.location.href="bogolive://exit"
    },
    unlockBtn(item) {
      console.log(item)
      if(item.is_show !== 1 && item.is_receive !== 1){
       console.log("解锁")
        Dialog.confirm({
          title: this.$t('column.is_unlocked'),
          confirmButtonText: this.$t('btn.confirm'),
          cancelButtonText: this.$t('btn.cancel'),
          confirmButtonColor: '#d85aff',
        }).then(() => {
          const uid = this.$route.query.uid
          const token = this.$route.query.token
          axios.get(this.baseUrlApi + this.baseUrlPath + "?ctl=user_h5&act=receive_level_dress", {
            params : {
              user_id: uid,
              token: token,
              id: item.id
            }
          }).then(res =>{
            console.log(res.data)
            Toast(res.data.error)
            if (res.data.status === 1) {
              this.convert()
            }
          })
        }).catch(() => {
          // on cancel
        })
      }
    },
    convert() {
      const token = this.$route.query.token
      axios.get(this.baseUrlApi + this.baseUrlPath + "?ctl=user_h5&act=level_dress", {
        params : {
          token: token
        }
      }).then(res =>{
        if (res.data.status === 0) {
          Toast(res.data.error)
          return false
        }
        this.userinfo = res.data.data.user
        this.level = res.data.data.level
        this.percentage = parseInt(this.level.percentage)
        this.car_list = res.data.data.car_list
        this.avatar_frame = res.data.data.avatar_frame
        this.article_text = res.data.data.article_text
        this.SVGA()
      })
    }
  }
}
</script>
<style>
</style>
