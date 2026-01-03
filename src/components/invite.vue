<template>
  <div id="invite" >
    <van-nav-bar placeholder safe-area-inset-top @click-left="onClickLeft" left-arrow />
    <van-row>
      <van-col span="10" offset="2" class="invite_bg_text">
        <img src="../assets/img/invite_bg_text.png"/>
      </van-col>
      <van-col span="14" offset="2" class="invite_bg_text_top_up">
        {{ $t('column.invite_proportion_text',{ proportion: proportion }) }}
      </van-col>
      <van-col span="22" offset="1" class="invite_bg_position">
        <van-col span="15" offset="1" class="invite_bg_position_title">{{ $t('column.Invitation_code') }}</van-col>
        <van-col span="7" class="invite_bg_position_rule" @click.native="protal_show = true"><van-icon name="question-o" size="20"/> {{ $t('column.rule') }}</van-col>
        <van-col span="22" offset="1" class="invite_bg_position_text">
         {{ $t('column.invited_user_sign_up') }}
        </van-col>
        <van-col span="22" offset="1">
          <van-field
              v-model="mycode"
              center
              clearable
              class="invite_bg_position_input"
              :label="$t('column.your_user_id')"
              label-width="100"
          >
            <template #button>
              <van-button color="#93969B" size="mini" round plain @click="copyBtn">{{ $t('column.copy') }}</van-button>
            </template>
          </van-field>
        </van-col>
        <van-col span="22" offset="1">
          <van-button class="invite_bg_position_button" color="linear-gradient(to right, #F12CC0, #AE2CF1)" block round @click="UpSharemoneyBtn">{{ $t('column.invite_now') }}</van-button>
        </van-col>
        <van-col span="22" offset="1" class="invite_bg_position_release" @click="Jump_log">
          {{ $t('column.release_record') }} <van-icon name="arrow" />
        </van-col>
      </van-col>
      <van-col span="24" class="invite_bg_card">
        <van-tabs type="card">
          <van-tab :title="$t('column.my_rewards')">
            <van-col span="22" offset="1" class="invite_bg_card_bg">
              <van-col span="13">
                <van-col span="24" class="invite_bg_card_bg_sum"> {{ total_money }}</van-col>
                <van-col span="24" class="invite_bg_card_bg_coin"> <img src="../assets/img/coin.png"/> {{ $t('column.receive')}} ({{ diamonds }})</van-col>
              </van-col>
              <van-col span="11">
                <van-col span="24" class="invite_bg_card_bg_people"> {{ people_sum }} </van-col>
                <van-col span="24" class="invite_bg_card_bg_coin">{{ $t('column.invite_people') }}</van-col>
              </van-col>
            </van-col>
            <van-col span="22" offset="1" class="invite_bg_card_bg">
              <van-col span="17" offset="1" class="invite_bg_card_bg_available">
                <img src="../assets/img/coin.png"/> {{ $t('column.available') }} {{ diamonds }} <span> {{ unclaimed_money }}</span>
              </van-col>
              <van-col span="6" class="invite_bg_card_bg_btn">
                <van-button color="#AE2CF1" size="small" round @click="ReceiveBtn">{{ $t('column.receive') }}</van-button>
              </van-col>
            </van-col>
            <van-col span="22" offset="1" class="invite_bg_card_bg invite_bg_card_bg_bottom">
              <van-col span="22" offset="1" class="invite_bg_card_bg_last">{{ $t('column.available_form_last_month') }} </van-col>
            </van-col>
          </van-tab>
          <van-tab :title="$t('column.list_invitees')">
            <!--  列表    -->
            <van-col span="22" offset="1" class="invite_bg_card_list">
              <van-list>
                <van-cell v-for="(item,i) in list" :key="i">
                  <van-col span="4" class="invite_bg_card_list_avatar">
                    <van-image
                        width="11vw"
                        height="11vw"
                        fit="cover"
                        round
                        :src="item.head_image"
                    />
                  </van-col>
                  <van-col span="8">
                    <van-col span="24" class="invite_bg_card_list_cell_name">{{ item.nick_name }}</van-col>
                    <van-col span="24" class="invite_bg_card_list_cell_coin"> <img src="../assets/img/coin.png"/> {{ item.coin }}</van-col>
                  </van-col>
                  <van-col span="12" class="invite_bg_card_list_cell_days"> {{ $t('column.remaining')}} <span>{{ item.day }}</span> {{ $t('other.days') }} </van-col>
                </van-cell>
              </van-list>
            </van-col>
          </van-tab>
        </van-tabs>
      </van-col>
      <van-popup v-model="protal_show" round class="invite_rule_popup">
        <van-col span="22" offset="1" class="invite_bg_card_protal">
          <div v-html="protal"></div>
        </van-col>
        <van-col span="16" offset="4" class="invite_rule_popup_btn">
          <van-button color="#AE2CF1" block round @click="protal_show = false">{{ $t('btn.confirm') }}</van-button>
        </van-col>
      </van-popup>
    </van-row>
  </div>
</template>
<script>
import '@/assets/css/style.css'
import axios from 'axios'
import {Dialog, Toast} from 'vant'
import {judgeIosAndroid} from "../assets/js/models";

export default {
  data:function() {
    return {
      diamonds: undefined,
      card: 1,
      protal_show: false,
      mycode: undefined,
      people_sum: 0,
      unclaimed_money: 0,
      total_money: 0,
      proportion: 0,
      protal: undefined,
      list: [],
    }
  },
  created() {
   this.get_list()
  },
  methods: {
    onClickLeft() {
      // 拦截关闭h5
      window.location.href="bogolive://exit"
    },
    Jump_log() {
      // 拦截返回app
      const token = this.$route.query.token
      this.$router.push({
        path: "/invite_log",
        query:{ token: token }
      })
    },
    get_list(){
      const uid = this.$route.query.uid
      const token = this.$route.query.token
      axios.get(this.baseUrlApi + this.baseUrlPath + "?ctl=invite_vue&act=invite_index",{ params:{ uid: uid, token: token }}).then(res =>{
        console.log(res)
        if(res.data.status===1){
          this.list = res.data.data.list
          this.mycode = res.data.data.mycode
          this.people_sum = res.data.data.people_sum
          this.unclaimed_money = res.data.data.unclaimed_money
          this.total_money = res.data.data.total_money
          this.proportion = res.data.data.proportion
          this.protal = res.data.data.protal
          this.diamonds = res.data.data.diamonds
        }else{
          Toast.fail(res.data.error);
        }
      })
    },
    //分享链接
    UpSharemoneyBtn() {
      //  拦截
      const isIos = judgeIosAndroid();
      if (isIos === true) {
        // 邀请好友
        window.location.href="live://live?action=copy_share_url&copy=" + this.url;
      } else {
        // ios传值方法goSubmitted（val）传值方式
        window.AndroidJs.copy_share(this.url)
      }
    },
    copyBtn() {
      // 创建一个临时的输入框
      const input = document.createElement('input');
      input.value = this.mycode; // 将链接内容设置为输入框的值
      document.body.appendChild(input); // 将输入框添加到页面中
      input.select(); // 选中输入框的内容
      document.execCommand('copy'); // 执行复制操作
      document.body.removeChild(input); // 删除临时输入框
      console.log('复制成功:');
      Toast(this.$t('column.copy_successful'))
    },
    ReceiveBtn() {
      // 领取
      Dialog.confirm({
        message: this.$t('column.is_claim_reward'),
        confirmButtonText: this.$t('btn.confirm'),
        cancelButtonText: this.$t('btn.cancel'),
      }).then(() => {
        const uid = this.$route.query.uid
        const token = this.$route.query.token
        axios.get(this.baseUrlApi + this.baseUrlPath + "?ctl=invite_vue&act=receive_invitation_rewards", {
          params: {
            uid: uid,
            token: token
          }
        }).then(res => {
          Toast(res.data.error)
          if (res.data.status === 1) {
            this.get_list()
          }
        })
      })
    }
  }
}
</script>
<style>
</style>
