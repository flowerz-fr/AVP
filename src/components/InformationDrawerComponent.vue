<script setup>
import CloseButtonComponent from './CloseButtonComponent.vue'
import BarGraphComponent from './BarGraphComponent.vue'
import SelectComponent from './SelectComponent.vue'
import { useWorkshopStore } from '@/stores/workshopStore'
import { computed, ref } from 'vue'
import RowComponent from './RowComponent.vue'
import GroupedStackedBarGraphComponent from './GroupedStackedBarGraphComponent.vue'

const props = defineProps({
    isDrawerOpen: {
        type: Boolean,
        required: true
    }
})
const store = useWorkshopStore()
const printDate = ref("blank")
const showThumbnail = ref("")
const emit = defineEmits(["closeDrawer"])

const showImagePopup = ref(false)
const openImagePopup = () => {
    showImagePopup.value = true
}
const closeImagePopup = () => {
    showImagePopup.value = false
}

const onCloseButtonClicked = () => {
    store.dismountWorkshop()
    emit("closeDrawer")
}

const updatePrintDate = () => {
    var date = new Date()
    printDate.value = date.toLocaleDateString("fr")
    if(store.currentWorkshop.image == "no")
        showThumbnail.value = "no-image"
    else
        showThumbnail.value = ""
    setTimeout(function() {
        print()
    }, 50)
}

const indicator1Name = computed(() => {
    return store.currentWorkshop.project == "DEM" ? "Caractérisation" : (store.currentWorkshop.totIndicator1 != "" ? store.currentWorkshop.totIndicator1 : "")
})

const indicator2Name = computed(() => {
    return store.currentWorkshop.project == "DEM" ? "Assainissement" : (store.currentWorkshop.totIndicator2 != "" ? store.currentWorkshop.totIndicator2 : "")
})

const indicator3Name = computed(() => {
    return store.currentWorkshop.project == "DEM" ? "Démantèlement" : (store.currentWorkshop.totIndicator3 != "" ? store.currentWorkshop.totIndicator3 : "")
})

const indicator4Name = computed(() => {
    return store.currentWorkshop.project == "DEM" ? "Déclassement radio." : (store.currentWorkshop.totIndicator4 != "" ? store.currentWorkshop.totIndicator4 : "")
})

const indicator5Name = computed(() => {
    return store.currentWorkshop.project == "DEM" ? "" : (store.currentWorkshop.totIndicator5 != "" ? store.currentWorkshop.totIndicator5 : "")
})
const updateContentWithBr = computed(() => {
    if (!store.currentWorkshop.updateContent) return ""
    return store.currentWorkshop.updateContent
        .replace(/\\n/g, "<br>")
        .replace(/\n/g, "<br>")
})

// Gestion du "voir plus"
const showAllUpdateContent = ref(false)
const maxLines = 2

const updateContentLines = computed(() => {
    // Découpe le texte en lignes (sur <br>)
    return updateContentWithBr.value.split('<br>')
})

const displayedUpdateContent = computed(() => {
    if (showAllUpdateContent.value) {
        return updateContentWithBr.value
    }
    // Affiche seulement les 2 premières lignes
    return updateContentLines.value.slice(0, maxLines).join('<br>')
})

const hasMoreLines = computed(() => {
    return updateContentLines.value.length > maxLines
})
</script>

<template>
    <Transition>
        <div v-if="props.isDrawerOpen"
            class="drawer absolute top-0 left-0 h-screen bg-white w-1/4 shadow-md pointer-events-auto border-r border-r-zinc-300 overflow-y-scroll resize-x">
            <!-- Miniature cliquable -->
            <img
                :src="'/src/assets/images/' + store.currentWorkshop.image + '.jpg'"
                class="w-full drawer-thumbnail cursor-pointer max-h-60 object-contain mx-auto"
                :class="showThumbnail"
                :alt="store.currentWorkshop.image"
                @click="openImagePopup"
            />
            <!-- Pop-up image grand format -->
            <div v-if="showImagePopup" class="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-70">
                <img
                    :src="'/src/assets/images/' + store.currentWorkshop.image + '.jpg'"
                    class="max-w-3xl max-h-[80vh] rounded shadow-lg"
                    :alt="store.currentWorkshop.image"
                />
                <button
                    class="absolute top-4 right-4 bg-white rounded-full px-3 py-1 shadow"
                    @click="closeImagePopup"
                >Fermer</button>
            </div>
            <div class="px-8 pt-4 w-full">
                <CloseButtonComponent @action="onCloseButtonClicked" />
                    <div class="flex items-start justify-between">
                        <!-- Bloc gauche : titre + infos -->
                        <div>
                            <h1 class="heading mb-0">
                                {{ store.currentWorkshop.workshop }}
                            </h1>
                            <h3 class="m-0">
                                {{ store.currentWorkshop.project }} - INB {{ store.currentWorkshop.inb }}
                            </h3>
                            <p class="text-xs mb-1 italic">
                                Fin de {{ store.currentWorkshop.project }} en {{ store.currentWorkshop.end }}
                            </p>
                        </div>

                        <!-- Bloc droit : select -->
                        <SelectComponent
                            :options="store.zoneOptions"
                            @print="updatePrintDate"
                        />
                    </div>

                    <div class="my-1">
                        <p class="text-sm ">{{ store.currentWorkshop.description }}</p>
                    </div>
                <div>
                    <div class="my-3">
                      <h1>Évolution sur la période</h1>
                      <p class="text-xs mb-1">Mise à jour le {{ store.currentWorkshop.updateDate }}</p>
                      <div class="text-sm" v-html="displayedUpdateContent"></div>
                      <span v-if="hasMoreLines && !showAllUpdateContent" class="text-blue-600 text-xs cursor-pointer select-none" @click="showAllUpdateContent = true">
                      ...voir plus
                      </span>
                      <span v-if="showAllUpdateContent && hasMoreLines" class="text-blue-600 text-xs cursor-pointer select-none ml-2" @click="showAllUpdateContent = false">
                      réduire
                      </span>
                  </div>
                </div>
                <div class="my-3">
                    <h1>Avancement</h1>
                    <div class="border-t border-gray-100">
                        <dl class="divide-y divide-gray-100">
                            <RowComponent v-if="indicator1Name != ''" :title="indicator1Name" :indicator-idx="1" />
                            <RowComponent v-if="indicator2Name != ''" :title="indicator2Name" :indicator-idx="2" />
                            <RowComponent v-if="indicator3Name != ''" :title="indicator3Name" :indicator-idx="3" />
                            <RowComponent v-if="indicator4Name != ''" :title="indicator4Name" :indicator-idx="4" />
                            <RowComponent v-if="indicator5Name != ''" :title="indicator5Name" :indicator-idx="5" />
                        </dl>
                    </div>
                </div>
            </div>
            <div class="px-3">
                <BarGraphComponent v-if="store.currentWorkshop.project == 'DEM'" />
                <GroupedStackedBarGraphComponent v-else />
            </div>
            <div class="hidden print absolute bottom-1 w-full text-center bot">
                <p>{{ printDate }}</p>
            </div>
        </div>
    </Transition>
</template>

<style scoped>
.v-enter-active,
.v-leave-active {
    transition: left 0.3s ease;
}

.v-enter-from,
.v-leave-to {
    left: -25vw;
}
</style>
